import "server-only";
import { createHmac } from "node:crypto";

const REQUEST_LIMIT = 3;

type GuardResult = "allowed" | "rate_limit" | "unavailable";

const globals = globalThis as typeof globalThis & {
  tokenTrimLeadGuard?: {
    minute: number;
    requests: number;
  };
};

const RATE_SCRIPT = `
local count = redis.call("INCR", KEYS[1])

if count == 1 then
  redis.call("EXPIRE", KEYS[1], 120)
end

return count
`;

export async function checkLeadRateLimit(
  request: Request
): Promise<GuardResult> {
  const minute = Math.floor(Date.now() / 60000);

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url && !token && process.env.NODE_ENV !== "production") {
    const state = globals.tokenTrimLeadGuard ?? {
      minute,
      requests: 0,
    };

    if (state.minute !== minute) {
      state.minute = minute;
      state.requests = 0;
    }

    globals.tokenTrimLeadGuard = state;

    if (state.requests >= REQUEST_LIMIT) {
      return "rate_limit";
    }

    state.requests += 1;
    return "allowed";
  }

  if (!url || !token) {
    return "unavailable";
  }

  const ip = process.env.VERCEL === "1"
    ? request.headers.get("x-vercel-forwarded-for")
        ?.split(",")[0].trim() || "unknown"
    : "unknown";

  const identity = createHmac("sha256", token)
    .update(ip)
    .digest("hex");

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        RATE_SCRIPT,
        1,
        `tokentrim:leads:${identity}:${minute}`,
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return "unavailable";

    const data = await response.json();

    if (!Number.isInteger(data.result)) {
      return "unavailable";
    }

    return data.result > REQUEST_LIMIT
      ? "rate_limit"
      : "allowed";
  } catch {
    return "unavailable";
  }
}
