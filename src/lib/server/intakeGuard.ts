import { checkRateLimit } from "@/lib/server/rateLimit";

export async function reserveIntakeBudget(
  request: Request
) {
  return checkRateLimit(request, "intake");
}
