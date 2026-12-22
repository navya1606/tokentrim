"use client";

import { useState, useRef } from "react";
import LeadForm from "@/components/LeadForm";
import { optimizeWorkload } from "@/lib/optimizer";
import DownloadPdf from "@/components/DownloadPdf";

import type { ValidWorkload } from "@/lib/workload";

type Props = {
  workloads: ValidWorkload[];
};

export default function ShareReport({ workloads }: Props) {
  const [loading, setLoading] = useState(false);
  const [reportUrl, setReportUrl] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const reportPromise = useRef<Promise<string> | null>(null);



  const monthlySavings = workloads.reduce(
    (sum, workload) =>
      sum + optimizeWorkload(workload).recommendedPlan.monthlySavings,
    0
  );

  async function createReport(): Promise<string> {
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ workloads }),
    });

    const data = await response.json();

    if (!response.ok || !data.reportId) {
      throw new Error("Unable to save report.");
    }

    return data.reportId;
  }

  function getReportId(): Promise<string> {
    if (!reportPromise.current) {
      reportPromise.current = createReport().catch((error) => {
        reportPromise.current = null;
        throw error;
      });
    }

    return reportPromise.current;
  }

  async function generateReport() {
    setLoading(true);
    setError("");

    try {
      const reportId = await getReportId();

      setReportUrl(
        `${window.location.origin}/report/${reportId}`
      );
    } catch {
      setError("Unable to generate report. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(reportUrl);
      setCopied(true);
      setError("");

      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Please copy the link manually.");
    }
  }

  return (
    <>
      <LeadForm
        getReportId={getReportId}
        monthlySavings={monthlySavings}
      />

      <DownloadPdf workloads={workloads} />

      <section className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
      <h3 className="text-2xl font-bold text-slate-900">
        Share your savings report
      </h3>

      <p className="mt-2 text-slate-600">
        Create a shareable link to your optimization results.
        Anyone with the link can view your models, usage
        and estimated savings.
      </p>

      <p className="mt-2 text-sm text-slate-500">
        Only workload information and savings are included.
      </p>

      {!reportUrl ? (
        <button
          type="button"
          onClick={generateReport}
          disabled={loading}
          className="mt-5 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
        >
          {loading ? "Generating report..." : "Share report"}
        </button>
      ) : (
        <div className="mt-5 space-y-4">
          <input
            aria-label="Shareable report link"
            readOnly
            value={reportUrl}
            onFocus={(event) => event.target.select()}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyLink}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              {copied ? "Link copied!" : "Copy link"}
            </button>

            <a
              href={reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-emerald-700 px-6 py-3 font-semibold text-emerald-700 hover:bg-white"
            >
              View report
            </a>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 text-red-700">
          {error}
        </p>
      )}
    </section>
    </>
  );
}

