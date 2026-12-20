import { checkRateLimit } from "@/lib/server/rateLimit";

export async function checkLeadRateLimit(
  request: Request
) {
  const result = await checkRateLimit(request, "leads");

  return result === "daily_limit"
    ? "rate_limit"
    : result;
}
