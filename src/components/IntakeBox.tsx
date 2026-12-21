"use client";

import { useState } from "react";
import {
  intakeResponseSchema,
  type ExtractedWorkload,
} from "@/lib/intake";

export default function IntakeBox({
  onExtract,
}: {
  onExtract: (workloads: ExtractedWorkload[]) => void;
}) {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function extractLocally() {
    setError("");
    setSuccess("");

    const s = description.toLowerCase().replace(
      /\b\d{1,3}(?:,\d{3})+\b/g,
      x => x.replaceAll(",", "")
    );

    const read = (pattern: RegExp) => {
      const matches = [...s.matchAll(pattern)];
      if (matches.length !== 1) return null;

      const n = Number(matches[0][1]) *
        (matches[0][2] === "k" ? 1000 : 1);

      return Number.isFinite(n) ? n : null;
    };

    const requests = read(
      /(?<![\w.,+-])(\d+(?:\.\d+)?)(k)?\s+(?:requests|resumes|products|emails|invoices|chats|tickets|calls)\s+(?:per month|a month|each month|every month|monthly)\b/g
    );

    const inputTokens = read(
      /(?<![\w.,+-])(\d+(?:\.\d+)?)(k)?\s+input tokens?\b/g
    );

    const outputTokens = read(
      /(?<![\w.,+-])(\d+(?:\.\d+)?)(k)?\s+output tokens?\b/g
    );

    const caching = read(
      /(?<![\w.,+-])(\d+(?:\.\d+)?)\s*%\s+(?:of (?:our |the )?)?(?:prompts?|instructions?|input tokens?)\s+(?:(?:is|are)\s+)?(?:repeated|identical|reused)\b/g
    );

    const batch = read(
      /(?<![\w.,+-])(\d+(?:\.\d+)?)\s*%\s+(?:of (?:our |the )?\w+ )?(?:can be |are |is )?(?:processed |run )?(?:in batches|batched|overnight)\b/g
    );

    if (requests === null) {
      setError(
        "Please describe one workload with a monthly request count, or use the manual form."
      );
      return;
    }

    const result = intakeResponseSchema.safeParse({
      workloads: [{
        provider: null,
        model: null,
        requests,
        inputTokens,
        outputTokens,
        caching,
        batch,
        task: null,
        quality: null,
        inferred: [],
      }],
    });

    if (!result.success) {
      setError(
        "Some values are outside the supported range. Please check your description."
      );
      return;
    }

    if (!window.confirm(
      "Replace the current workload entries with one locally extracted workload?"
    )) {
      return;
    }

    onExtract(result.data.workloads);

    setSuccess(
      "Basic values extracted locally without AI. Verify the numbers and complete the remaining fields manually."
    );
  }

  async function extract() {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
        signal: AbortSignal.timeout(50000),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI intake is unavailable.");
      }

      const result = intakeResponseSchema.parse(data);

      onExtract(result.workloads);

      setSuccess(
        "Workloads extracted. Review the inferred values and complete missing fields before calculating."
      );

    } catch (error) {
      setError(
        error instanceof Error && error.name === "TimeoutError"
          ? "AI extraction is taking longer than expected. Please try again or use the manual form."
          : error instanceof Error
          ? error.message
          : "AI extraction failed. Continue with manual input."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
      <h3 className="text-xl font-semibold">
        Describe your workload in plain English
      </h3>

      <label htmlFor="intake-description" className="mt-3 block text-sm">
        Include your models, tasks, request volume and token usage.
      </label>

      <textarea
        id="intake-description"
        rows={4}
        maxLength={4000}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="We run a customer support bot with 40,000 requests per month..."
        className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-4"
      />

      <p className="mt-2 text-right text-xs text-slate-500">
        {description.length}/4000
      </p>

      <button
        type="button"
        disabled={loading || description.trim().length < 10}
        onClick={extract}
        className="mt-3 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Extracting workloads..." : "Extract into form"}
      </button>

      <p className="mt-3 text-sm text-slate-600">
        Successful extraction replaces the workload entries below.
        Review every field before calculating.
        Do not include API keys or confidential information.
      </p>

      <button
        type="button"
        onClick={extractLocally}
        disabled={loading || description.trim().length < 10}
        className="mt-3 rounded-xl border border-emerald-700 bg-white px-5 py-3 font-semibold text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
      >
        Extract basic values without AI
      </button>

      <p className="mt-2 text-xs text-slate-600">
        Works without an AI connection for one workload.
        Recognizes common request counts, token usage and percentages.
        Review all values before calculating.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="mt-4 text-sm text-emerald-800">
          {success}
        </p>
      )}
    </div>
  );
}
