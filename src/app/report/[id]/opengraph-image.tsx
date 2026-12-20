import { ImageResponse } from "next/og";
import { getSupabaseAdmin } from "@/lib/server/supabase";
import { z } from "zod";

export const alt = "TokenTrim AI cost savings report";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!z.string().uuid().safeParse(id).success) {
    return new Response("Invalid report", { status: 404 });
  }

  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("reports")
    .select("annual_savings,current_monthly,optimized_monthly")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return new Response("Report unavailable", { status: 503 });
  }

  if (!data) {
    return new Response("Report not found", { status: 404 });
  }

  const current = Number(data.current_monthly);
  const optimized = Number(data.optimized_monthly);

  const savings = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(data.annual_savings));

  const percentage = current > 0
    ? ((current - optimized) / current) * 100
    : 0;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "65px 80px",
          background: "#062c26",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{
            fontSize: 48,
            fontWeight: 700,
            color: "#6ee7b7",
          }}>
            TokenTrim
          </div>

          <div style={{
            fontSize: 24,
            color: "#a7f3d0",
          }}>
            AI COST REPORT
          </div>
        </div>

        <div style={{
          display: "flex",
          flexDirection: "column",
        }}>
          <div style={{
            fontSize: 36,
            color: "#d1fae5",
          }}>
            Estimated annual savings
          </div>

          <div style={{
            fontSize: savings.length > 15 ? 65 : 100,
            fontWeight: 700,
            marginTop: 12,
            color: "#ffffff",
          }}>
            {savings}
          </div>

          <div style={{
            fontSize: 36,
            color: "#6ee7b7",
            marginTop: 20,
          }}>
            {`${percentage.toFixed(1)}% potential cost reduction`}
          </div>
        </div>

        <div style={{
          display: "flex",
          borderTop: "1px solid #39776b",
          paddingTop: 25,
          fontSize: 28,
          color: "#d1fae5",
        }}>
          Spend less on AI. Make every token count.
        </div>
      </div>
    ),
    size
  );
}

