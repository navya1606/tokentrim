
"use client";

import OptimizationResults from "@/components/OptimizationResults";
import ShareReport from "@/components/ShareReport";
import IntakeBox from "@/components/IntakeBox";
import { INTAKE_FIELDS, type ExtractedWorkload } from "@/lib/intake";
import { useEffect, useState } from "react";
import { calculateCurrentCost } from "@/lib/costEngine";
import { validateWorkload } from "@/lib/workload";
import { getModelsByProvider, PRICING_SOURCES } from "@/lib/models";

type Workload = {
  inferred?: ExtractedWorkload["inferred"];
  id: string;
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  caching: string;
  batch: string;
};

const providers = Object.keys(PRICING_SOURCES);

const tasks = [
  "Chat",
  "Classification / Extraction",
  "Summarisation",
  "Code generation",
  "RAG / Q&A",
  "Agentic / Multi-step",
];

const qualities = [
  "Must stay frontier",
  "Good enough is fine",
  "Cheapest that works",
];

function createWorkload(id: string): Workload {
  return {
    id,
    provider: "OpenAI",
    model: "",
    requests: "",
    inputTokens: "",
    outputTokens: "",
    task: "Chat",
    quality: "Good enough is fine",
    caching: "0",
    batch: "0",
  };
}

const numericFields = [
  { key: "requests", label: "Monthly requests" },
  { key: "inputTokens", label: "Average input tokens" },
  { key: "outputTokens", label: "Average output tokens" },
  { key: "caching", label: "Repeated prompt (%)" },
  { key: "batch", label: "Batch-eligible requests (%)" },
] as const;

const inputStyle =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600";

export default function WorkloadForm() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload("workload-1"),
  ]);

  const [restored, setRestored] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("tokentrim-workloads");

        if (saved) {
          const parsed = JSON.parse(saved);
          const keys = Object.keys(createWorkload(""));

          if (
            Array.isArray(parsed) &&
            parsed.length > 0 &&
            parsed.every(
              (item) =>
                item &&
                typeof item === "object" &&
                keys.every((key) => typeof item[key] === "string")
            )
          ) {
            setWorkloads(
              parsed.map((item: Workload) => {
                const provider = providers.includes(item.provider) || item.provider === ""
                  ? item.provider
                  : "OpenAI";

                const validModel = getModelsByProvider(provider).find(
                  (model) => model.id === item.model ||
                    model.name === item.model
                );

                return {
                  ...item,
                  provider,
                  model: validModel?.id ?? "",
                  inferred: Array.isArray(item.inferred) ? item.inferred.filter((field) => INTAKE_FIELDS.includes(field)) : [],
                };
              })
            );
          }
        }
      } catch {
        // Continue with the default workload.
      } finally {
        setRestored(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (restored) {
      try {
        localStorage.setItem(
          "tokentrim-workloads",
          JSON.stringify(workloads)
        );
      } catch {
        // The form remains usable if browser storage is unavailable.
      }
    }
  }, [workloads, restored]);

const [showEstimate, setShowEstimate] = useState(false);

  const checks = showEstimate
    ? workloads.map(validateWorkload)
    : [];

  const errors = checks.flatMap((result, index) =>
    result.success
      ? []
      : result.error.issues.map(
          (issue) => `Workload ${index + 1}: ${issue.path.join(".")} - ${issue.message}`
        )
  );

  const monthlyCosts =
    showEstimate && errors.length === 0
      ? checks.map((result) =>
          result.success ? calculateCurrentCost(result.data) : 0
        )
      : [];

  const totalCost = monthlyCosts.reduce(
    (sum, cost) => sum + cost, 0
  );

  const currency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  function update(
    id: string,
    field: Exclude<keyof Workload, "id" | "inferred">,
    value: string
  ) {
    setWorkloads((previous) =>
      previous.map((workload) =>
        workload.id === id
          ? {
              ...workload,
              [field]: value,
              inferred: workload.inferred?.filter((item) => item !== field && (field !== "provider" || item !== "model")),
              ...(field === "provider" ? { model: "" } : {}),
            }
          : workload
      )
    );
  }


  function applyExtracted(items: ExtractedWorkload[]) {
    setWorkloads(
      items.map((item) => ({
        id: crypto.randomUUID(),
        provider: item.provider ?? "",
        model: item.model ?? "",
        requests: String(item.requests ?? ""),
        inputTokens: String(item.inputTokens ?? ""),
        outputTokens: String(item.outputTokens ?? ""),
        task: item.task ?? "",
        quality: item.quality ?? "",
        caching: String(item.caching ?? ""),
        batch: String(item.batch ?? ""),
        inferred: item.inferred,
      }))
    );

    setShowEstimate(false);
  }
  function addWorkload() {
    setWorkloads((previous) => [
      ...previous,
      createWorkload(crypto.randomUUID()),
    ]);
  }

  function removeWorkload(id: string) {
    setWorkloads((previous) =>
      previous.filter((workload) => workload.id !== id)
    );
  }

  return (
    <section id="workload" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl font-bold">
        Describe your AI workload
      </h2>

      <p className="mt-2 text-slate-600">
        Add each AI task you currently run.
      </p>

      <IntakeBox onExtract={applyExtracted} />

      {workloads.map((workload, index) => (
        <fieldset
          key={workload.id}
          className="mt-6 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <legend className="px-2 text-lg font-semibold">
            Workload {index + 1}
          </legend>

          {workload.inferred && workload.inferred.length > 0 && (
            <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              AI-inferred fields: {workload.inferred.join(", ")}.
              Please verify these values.
            </p>
          )}
<div className="grid gap-5 md:grid-cols-2">

            <label className="text-sm font-medium">
              AI Provider
              <select
                className={inputStyle}
                value={workload.provider}
                onChange={(e) =>
                  update(workload.id, "provider", e.target.value)
                }
              >
                <option value="">Select AI provider</option>
                {providers.map((provider) => (
                  <option key={provider}>{provider}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium">
              Current AI Model
              <select
                className={inputStyle}
                value={workload.model}
                onChange={(e) =>
                  update(workload.id, "model", e.target.value)
                }
              >
                <option value="">Select AI model</option>
                {getModelsByProvider(workload.provider).map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </select>
            </label>

            {numericFields.map((field) => (
              <label key={field.key} className="text-sm font-medium">
                {field.label}
                <input
                  type="number"
                  min="0"
                  step="1"
                  max={
                    field.key === "caching" || field.key === "batch"
                      ? 100
                      : undefined
                  }
                  className={inputStyle}
                  value={workload[field.key]}
                  onChange={(e) =>
                    update(workload.id, field.key, e.target.value)
                  }
                />
              </label>
            ))}

            <label className="text-sm font-medium">
              Task type
              <select
                className={inputStyle}
                value={workload.task}
                onChange={(e) =>
                  update(workload.id, "task", e.target.value)
                }
              >
                <option value="">Select task</option>
                {tasks.map((task) => (
                  <option key={task}>{task}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium">
              Quality requirement
              <select
                className={inputStyle}
                value={workload.quality}
                onChange={(e) =>
                  update(workload.id, "quality", e.target.value)
                }
              >
                <option value="">Select quality requirement</option>
                {qualities.map((quality) => (
                  <option key={quality}>{quality}</option>
                ))}
              </select>
            </label>
          </div>

          {workloads.length > 1 && (
            <button
              type="button"
              onClick={() => removeWorkload(workload.id)}
              className="mt-5 text-sm font-medium text-red-600"
            >
              Remove workload {index + 1}
            </button>
          )}
        </fieldset>
      ))}

      <button
        type="button"
        onClick={addWorkload}
        className="mt-6 rounded-xl border border-emerald-700 px-6 py-3 font-semibold text-emerald-700 hover:bg-emerald-50"
      >
        + Add another workload
      </button>
    <div className="mt-6">
        <button
          type="button"
          onClick={() => setShowEstimate(true)}
          className="rounded-xl bg-emerald-700 px-8 py-4 font-semibold text-white hover:bg-emerald-800"
        >
          Calculate savings
        </button>
      </div>

      {showEstimate && errors.length > 0 && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800"
        >
          <h3 className="font-semibold">Correct your workload inputs</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {showEstimate && errors.length === 0 && (
        <div
          aria-live="polite"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-8"
        >
          <h3 className="text-2xl font-bold">Current cost estimate</h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 p-6">
              <p className="text-sm text-slate-600">Monthly spend</p>
              <p className="mt-2 text-4xl font-bold text-emerald-700">
                {currency(totalCost)}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-6">
              <p className="text-sm text-slate-600">Annual spend</p>
              <p className="mt-2 text-4xl font-bold">
                {currency(totalCost * 12)}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {monthlyCosts.map((cost, index) => (
              <div
                key={workloads[index].id}
                className="flex justify-between border-b border-slate-100 py-3"
              >
                <span>Workload {index + 1}</span>
                <strong>{currency(cost)}/month</strong>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Estimated at standard list prices before caching,
            batch processing or other optimizations.
          </p>
        </div>
      )}

    
      {showEstimate && errors.length === 0 && (
        <OptimizationResults
          workloads={workloads.flatMap((workload) => {
            const parsed = validateWorkload(workload);
            return parsed.success ? [parsed.data] : [];
          })}
        />
      )}

      {showEstimate && errors.length === 0 && (
        <ShareReport
          key={JSON.stringify(workloads)}
          workloads={workloads.flatMap((workload) => {
            const parsed = validateWorkload(workload);
            return parsed.success ? [parsed.data] : [];
          })}
        />
      )}
</section>
  );
}






