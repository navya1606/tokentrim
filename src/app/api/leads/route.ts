import { leadSchema } from "@/lib/lead";
import { getSupabaseAdmin } from "@/lib/server/supabase";
import { sendReportEmail } from "@/lib/server/email";
import { checkLeadRateLimit } from "@/lib/server/leadGuard";

function failure(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  try {
    const guard = await checkLeadRateLimit(request);

    if (guard === "rate_limit") {
      return failure(
        "Too many requests. Please try again in a minute.",
        429
      );
    }

    if (guard === "unavailable") {
      return failure("Service temporarily unavailable.", 503);
    }

    const body = await request.text();

    if (body.length > 3000) {
      return failure("Request too large.", 413);
    }

    let input;

    try {
      input = JSON.parse(body);
    } catch {
      return failure("Invalid JSON.", 400);
    }

    const parsed = leadSchema.safeParse(input);

    if (!parsed.success) {
      return failure("Please check your details.", 400);
    }

    const lead = parsed.data;
    const supabase = getSupabaseAdmin();

    const { data: report, error: reportError } =
      await supabase
        .from("reports")
        .select("id, annual_savings")
        .eq("id", lead.reportId)
        .maybeSingle();

    if (reportError) {
      return failure("Unable to retrieve report.", 500);
    }

    if (!report) {
      return failure("Report not found.", 404);
    }

    const { data: saved, error: saveError } =
      await supabase
        .from("leads")
        .insert({
          report_id: lead.reportId,
          email: lead.email,
          company: lead.company || null,
          role: lead.role || null,
          spend_band: lead.spendBand || null,
          intent: lead.intent,
          email_status: "pending",
        })
        .select("id")
        .single();

    let leadId = saved?.id;

    if (saveError?.code === "23505") {
      const { data: retry, error: retryError } =
        await supabase
          .from("leads")
          .update({ email_status: "pending" })
          .eq("report_id", lead.reportId)
          .eq("email", lead.email)
          .eq("intent", lead.intent)
          .eq("email_status", "failed")
          .select("id")
          .maybeSingle();

      if (retryError) {
        return failure("Unable to process request.", 500);
      }

      if (!retry) {
        return Response.json({
          success: true,
          message: "This request has already been received.",
        });
      }

      leadId = retry.id;
    } else if (saveError || !saved) {
      return failure("Unable to save your details.", 500);
    }

    try {
      await sendReportEmail({
        email: lead.email,
        reportId: report.id,
        annualSavings: Number(report.annual_savings),
      });
    } catch {
      await supabase
        .from("leads")
        .update({ email_status: "failed" })
        .eq("id", leadId);

      return failure(
        "Your details were saved, but email delivery failed.",
        502
      );
    }

    const { error: updateError } = await supabase
      .from("leads")
      .update({ email_status: "sent" })
      .eq("id", leadId);

    if (updateError) {
      console.error("Unable to update email status.");
    }

    return Response.json(
      {
        success: true,
        message: "Your report has been sent.",
      },
      { status: 201 }
    );
  } catch {
    return failure("Something went wrong. Please try again.", 500);
  }
}
