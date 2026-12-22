import { intakeRequestSchema, intakeResponseSchema } from "@/lib/intake";
import { buildIntakePrompt, GEMINI_RESPONSE_SCHEMA } from "@/lib/intakePrompt";
import { reserveIntakeBudget } from "@/lib/server/intakeGuard";



function failure(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    const raw = await request.text();

    if (Buffer.byteLength(raw, "utf8") > 20000) {
      return failure("Description is too long.", 413);
    }

    body = JSON.parse(raw);
  } catch {
    return failure("Invalid request.", 400);
  }

  const input = intakeRequestSchema.safeParse(body);

  if (!input.success) {
    return failure(
      "Enter a description between 10 and 4000 characters.",
      400
    );
  }

  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    return failure(
      "AI intake is unavailable. Please use the manual form.",
      503
    );
  }

  const payload = JSON.stringify({
    systemInstruction: {
      parts: [{ text: buildIntakePrompt() }],
    },
    contents: [{
      role: "user",
      parts: [{ text: input.data.description }],
    }],
    generationConfig: {
      maxOutputTokens: 4096,
      thinkingConfig: {
        thinkingLevel: "minimal",
      },
      responseFormat: {
        text: {
          mimeType: "APPLICATION_JSON",
          schema: GEMINI_RESPONSE_SCHEMA,
        },
      },
    },
  });

  if (Buffer.byteLength(payload, "utf8") > 24000) {
    return failure("AI input exceeds the allowed limit.", 413);
  }

  const decision = await reserveIntakeBudget(request);

  if (decision !== "allowed") {
    return failure(
      decision === "unavailable"
        ? "AI intake is unavailable. Use the manual form."
        : "AI usage limit reached. Use the manual form or try later.",
      decision === "unavailable" ? 503 : 429
    );
  }

  try {
    const signal = AbortSignal.timeout(40000);
    const sendRequest = (model: string) => fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key,
        },
        body: payload,
        cache: "no-store",
        signal,
      }
    );

    let response = await sendRequest("gemini-helium");

    if (response.status === 503) {
      console.warn("Gemini unavailable. Checking retry eligibility.");

      const delay = Math.max(
        1000,
        Number(response.headers.get("retry-after") ?? 0) * 1000
      );

      if (delay <= 3000 && !signal.aborted && !request.signal.aborted) {
        await response.body?.cancel();
        await new Promise((resolve) => setTimeout(resolve, delay));

        if (!signal.aborted && !request.signal.aborted) {
          const retryBudget = await reserveIntakeBudget(request);

          if (
            retryBudget === "allowed" &&
            !signal.aborted &&
            !request.signal.aborted
          ) {
            console.info("Trying Gemini Flash-Lite fallback.");
            response = await sendRequest("gemini-3.1-flash-lite");
            console.info("Fallback status:", response.status);
          }
        }
      }
    }

    if (response.status === 503) {
      return failure(
        "AI extraction is temporarily unavailable. Please try again later or use the manual form.",
        503
      );
    }

    if (!response.ok) {
      console.warn("Gemini request failed:", response.status);

      return failure(
        "AI extraction failed. Please continue using manual input.",
        502
      );
    }

    const data: {
      candidates?: {
        finishReason?: string;
        content?: {
          parts?: { text?: string; thought?: boolean }[];
        };
      }[];
    } = await response.json();

    const candidate = data.candidates?.[0];

    if (!candidate || candidate.finishReason !== "STOP") {
      return failure("AI response was incomplete. Use manual input.", 502);
    }

    const text = candidate.content?.parts
      ?.filter((part) => !part.thought)
      .map((part) => part.text ?? "")
      .join("") ?? "";

    const result = intakeResponseSchema.safeParse(
      JSON.parse(text)
    );

    if (!result.success) {
      return failure(
        "AI returned invalid workload data. Use manual input.",
        422
      );
    }

    return Response.json(result.data);

  } catch (error) {
    console.error(
      "Gemini extraction error:",
      error instanceof Error ? error.name : "UnknownError"
    );

    return failure(
      "AI extraction failed or timed out. Please use manual input.",
      502
    );
  }
}

