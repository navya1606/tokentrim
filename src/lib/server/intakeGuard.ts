import { createHmac } from "node:crypto";

const DAILY_CAP_CENTS = 500;
const RESERVATION_CENTS = 10;
const REQUESTS_PER_MINUTE = 5;

type GuardResult =
  | "allowed"
  | "rate_limit"
  | "daily_limit"
  | "unavailable";

type LocalState = {
  day: string;
  spend: number;
  minute: number;
  requests: number;
};

const globals = globalThis as typeof globalThis & {
  tokenTrimIntakeGuard?: LocalState;
};

const RESERVE_SCRIPT = `
local spend = tonumber(redis.call("GET", KEYS[1]) or "0")
local requests = tonumber(redis.call("GET", KEYS[2]) or "0")

if requests >= tonumber(ARGV[3]) then
  return 2
end

if spend + tonumber(ARGV[1]) > tonumber(ARGV[2]) then
  return 3
end

redis.call("SET", KEYS[1], spend + tonumber(ARGV[1]), "EX", 172800)
redis.call("SET", KEYS[2], requests + 1, "EX", 120)

return 1
`;

export async function reserveIntakeBudget(
  request: Request
): Promise<GuardResult> {
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  const minute = Math.floor(now / 60000);

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url && !token && process.env.NODE_ENV !== "production") {
    const state = globals.tokenTrimIntakeGuard ?? {
      day,
      spend: 0,
      minute,
      requests: 0,
    };

    if (state.day !== day) {
      state.day = day;
      state.spend = 0;
    }

    if (state.minute !== minute) {
      state.minute = minute;
      state.requests = 0;
    }

    globals.tokenTrimIntakeGuard = state;

    if (state.requests >= REQUESTS_PER_MINUTE) {
      return "rate_limit";
    }

    if (state.spend + RESERVATION_CENTS > DAILY_CAP_CENTS) {
      return "daily_limit";
    }

    state.requests += 1;
    state.spend += RESERVATION_CENTS;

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
        RESERVE_SCRIPT,
        2,
        `tokentrim:intake:daily:${day}`,
        `tokentrim:intake:rate:${identity}:${minute}`,
        RESERVATION_CENTS,
        DAILY_CAP_CENTS,
        REQUESTS_PER_MINUTE,
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return "unavailable";

    const data = await response.json();

    if (data.result === 1) return "allowed";
    if (data.result === 2) return "rate_limit";
    if (data.result === 3) return "daily_limit";

    return "unavailable";
  } catch {
    return "unavailable";
  }
}
