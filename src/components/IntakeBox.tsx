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
          ? `${error.message} You can continue with manual input.`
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
