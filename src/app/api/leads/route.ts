import { leadSchema } from "@/lib/lead";
import { getSupabaseAdmin } from "@/lib/server/supabase";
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

    if (Buffer.byteLength(body, "utf8") > 3000) {
      return failure("Request too large.", 413);
    }

    let input: unknown;

    try {
      input = JSON.parse(body);
    } catch {
      return failure("Invalid request.", 400);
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
        .select("id")
        .eq("id", lead.reportId)
        .maybeSingle();

    if (reportError) {
      return failure("Unable to retrieve report.", 500);
    }

    if (!report) {
      return failure("Report not found.", 404);
    }

    const { error } = await supabase
      .from("leads")
      .insert({
        report_id: report.id,
        email: lead.email,
        company: lead.company || null,
        role: lead.role || null,
        spend_band: lead.spendBand || null,
        intent: lead.intent,
        email_status: "not_requested",
      });

    if (error && error.code !== "23505") {
      console.error("Lead storage failed.", error.code);

      return failure(
        "Unable to save your request. Please try again.",
        500
      );
    }

    const messages = {
      call: "Your Meterline consultation request has been recorded.",
      price_alert: "Your interest in future price-drop alerts has been recorded.",
      report: "Your report registration has been saved. Download your PDF or use the share link below.",
    };

    return Response.json(
      {
        success: true,
        message: messages[lead.intent],
      },
      { status: 200 }
    );
  } catch {
    return failure(
      "Something went wrong. Please try again.",
      500
    );
  }
}