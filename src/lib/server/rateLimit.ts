import "server-only";
import { createHmac } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/server/supabase";

type Action = "intake" | "leads" | "reports";

export type GuardResult =
  | "allowed"
  | "rate_limit"
  | "daily_limit"
  | "unavailable";

export async function checkRateLimit(
  request: Request,
  action: Action
): Promise<GuardResult> {
  try {
    const secret = process.env.SUPABASE_SECRET_KEY;

    if (!secret) {
      return "unavailable";
    }

    const ip = process.env.VERCEL === "1"
      ? request.headers
          .get("x-vercel-forwarded-for")
          ?.split(",")[0].trim() || "unknown"
      : "local";

    const identity = createHmac("sha256", secret)
      .update(`tokentrim:${action}:${ip}`)
      .digest("hex");

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .rpc("check_rate_limit", {
        p_action: action,
        p_identity: identity,
      });

    if (error) {
      return "unavailable";
    }

    if (
      data === "allowed" ||
      data === "rate_limit" ||
      data === "daily_limit"
    ) {
      return data;
    }

    return "unavailable";
  } catch {
    return "unavailable";
  }
}
