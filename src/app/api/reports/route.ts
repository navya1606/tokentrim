import { checkRateLimit } from "@/lib/server/rateLimit";
import { z } from "zod";
import { workloadSchema } from "@/lib/workload";
import { optimizeWorkload } from "@/lib/optimizer";
import { PRICING_CHECKED } from "@/lib/models";
import { getSupabaseAdmin } from "@/lib/server/supabase";

const reportSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(20),
});

export async function POST(request: Request) {
  try {
    const guard = await checkRateLimit(request, "reports");

    if (guard === "rate_limit" || guard === "daily_limit") {
      return Response.json(
        { error: "Too many requests. Try again in a minute." },
        { status: 429 }
      );
    }

    if (guard === "unavailable") {
      return Response.json(
        { error: "Service temporarily unavailable." },
        { status: 503 }
      );
    }

    const body = await request.text();

    if (body.length > 30000) {
      return Response.json(
        { error: "Request too large." },
        { status: 413 }
      );
    }

    let input;

    try {
      input = JSON.parse(body);
    } catch {
      return Response.json(
        { error: "Invalid JSON." },
        { status: 400 }
      );
    }

    const parsed = reportSchema.safeParse(input);

    if (!parsed.success) {
      return Response.json(
        { error: "Invalid workload data." },
        { status: 400 }
      );
    }

    const workloads = parsed.data.workloads;

    const snapshot = workloads.map((workload) => {
      const result = optimizeWorkload(workload);

      return {
        recommendedPlan: result.recommendedPlan,
        topAlternatives: result.topAlternatives,
      };
    });

    const currentMonthly = snapshot.reduce(
      (sum, item) => sum + item.recommendedPlan.baseline,
      0
    );

    const optimizedMonthly = snapshot.reduce(
      (sum, item) => sum + item.recommendedPlan.optimizedCost,
      0
    );

    const annualSavings = Math.max(
      0,
      (currentMonthly - optimizedMonthly) * 12
    );

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("reports")
      .insert({
        workloads,
        snapshot,
        current_monthly: currentMonthly,
        optimized_monthly: optimizedMonthly,
        annual_savings: annualSavings,
        pricing_checked: PRICING_CHECKED,
      })
      .select("id")
      .single();

    if (error || !data) {
      return Response.json(
        { error: "Unable to save report." },
        { status: 500 }
      );
    }

    return Response.json(
      {
        reportId: data.id,
        reportPath: `/report/${data.id}`,
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { error: "Report creation failed." },
      { status: 500 }
    );
  }
}

