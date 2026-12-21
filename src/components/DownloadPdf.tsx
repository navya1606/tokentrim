"use client";

import { useState } from "react";
import { optimizeWorkload } from "@/lib/optimizer";
import { PRICING_CHECKED } from "@/lib/models";
import type { ValidWorkload } from "@/lib/workload";

type Props = {
  workloads: ValidWorkload[];
};

export default function DownloadPdf({ workloads }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function downloadReport() {
    setLoading(true);
    setError("");

    try {
      const { jsPDF } = await import("jspdf");

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const results = workloads.map((workload) => ({
        workload,
        plan: optimizeWorkload(workload).recommendedPlan,
      }));

      const current = results.reduce(
        (sum, item) => sum + item.plan.baseline,
        0
      );

      const optimized = results.reduce(
        (sum, item) => sum + item.plan.optimizedCost,
        0
      );

      const monthlySavings = Math.max(0, current - optimized);
      const annualSavings = monthlySavings * 12;

      const reduction = current > 0
        ? (monthlySavings / current) * 100
        : 0;

      const money = (value: number) =>
        new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(value);

      const green = "#047857";
      const dark = "#063D35";
      const navy = "#0F172A";
      const muted = "#475569";
      const white = "#FFFFFF";
      const mint = "#A7F3D0";
      const light = "#ECFDF5";
      const border = "#DCE8E5";

      function text(
        value: string,
        x: number,
        y: number,
        size: number,
        color: string,
        bold = false,
        maxWidth = 180
      ) {
        doc.setFont("helvetica", bold ? "bold" : "normal");
        doc.setFontSize(size);

        const width = doc.getTextWidth(value);

        if (width > maxWidth) {
          doc.setFontSize(size * maxWidth / width);
        }

        doc.setTextColor(color);
        doc.text(value, x, y);
      }

      function card(
        x: number,
        y: number,
        width: number,
        height: number,
        color: string
      ) {
        doc.setFillColor(color);
        doc.roundedRect(x, y, width, height, 3, 3, "F");
      }

      function outline(
        x: number,
        y: number,
        width: number,
        height: number
      ) {
        doc.setDrawColor(border);
        doc.setLineWidth(0.3);
        doc.roundedRect(x, y, width, height, 3, 3, "S");
      }

      function header() {
        doc.setFillColor("#F8FAFC");
        doc.rect(0, 0, 210, 297, "F");

        card(15, 12, 11, 11, green);
        text("T", 19, 20, 15, white, true);

        text("TokenTrim", 29, 20, 19, dark, true);

        text(
          "AI COST OPTIMIZATION REPORT",
          126, 19, 9, green, true, 68
        );
      }

      function footer(page: number, total: number) {
        doc.setDrawColor(border);
        doc.line(15, 275, 195, 275);

        text(
          "Pricing checked: " + PRICING_CHECKED,
          15, 282, 9, green, true, 120
        );

        text(
          "Page " + page + " of " + total,
          169, 282, 9, muted
        );

        text(
          "Estimates depend on actual usage and model quality. Validate recommendations before migration.",
          15, 289, 8, muted, false, 180
        );
      }

      header();

      card(15, 31, 180, 49, dark);

      text(
        "ESTIMATED ANNUAL SAVINGS",
        22, 43, 10, mint, true
      );

      text(
        money(annualSavings),
        22, 61, 29, white, true, 106
      );

      text(
        money(monthlySavings) + " saved monthly",
        22, 72, 11, mint, false, 105
      );

      doc.setDrawColor("#39766B");
      doc.line(132, 39, 132, 72);

      text(
        reduction.toFixed(1) + "%",
        140, 56, 23, mint, true, 47
      );

      text(
        "Cost reduction",
        140, 66, 10, white
      );

      card(15, 87, 87, 31, white);
      outline(15, 87, 87, 31);

      card(108, 87, 87, 31, light);
      outline(108, 87, 87, 31);

      text("Current monthly cost", 21, 98, 10, muted);

      text(
        money(current),
        21, 111, 19, navy, true, 75
      );

      text("Optimized monthly cost", 114, 98, 10, green);

      text(
        money(optimized),
        114, 111, 19, green, true, 75
      );

      card(15, 125, 180, 44, white);
      outline(15, 125, 180, 44);

      text(
        "Monthly cost comparison",
        21, 136, 13, navy, true
      );

      const maximum = Math.max(current, optimized, 0.01);

      text("Current", 21, 148, 10, muted);

      doc.setFillColor("#E2E8F0");
      doc.rect(51, 144, 93, 5, "F");

      if (current > 0) {
        doc.setFillColor("#64748B");
        doc.rect(
          51, 144,
          93 * current / maximum,
          5, "F"
        );
      }

      text(
        money(current),
        149, 148, 10, navy, true, 40
      );

      text("Optimized", 21, 160, 10, green);

      doc.setFillColor("#E2E8F0");
      doc.rect(51, 156, 93, 5, "F");

      if (optimized > 0) {
        doc.setFillColor("#059669");
        doc.rect(
          51, 156,
          93 * optimized / maximum,
          5, "F"
        );
      }

      text(
        money(optimized),
        149, 160, 10, green, true, 40
      );

      text(
        "Workload recommendations",
        15, 183, 15, navy, true
      );

      let y = 190;

      results.forEach(({ workload, plan }, index) => {
        if (y + 64 > 271) {
          doc.addPage();
          header();

          text(
            "Workload recommendations",
            15, 36, 15, navy, true
          );

          y = 43;
        }

        card(15, y, 180, 64, white);
        outline(15, y, 180, 64);

        text(
          "Workload " + (index + 1) + "  |  " + workload.task,
          21, y + 10, 12, navy, true, 160
        );

        text(
          "Current model: " + plan.currentModel.name,
          21, y + 19, 10, muted, false, 165
        );

        const recommendation =
          plan.strategy === "route"
            ? "Route " +
              Math.round(plan.targetShare * 100) +
              "% to " + plan.targetModel.name
            : plan.strategy === "switch"
              ? "Switch to " + plan.targetModel.name
              : "Keep " + plan.currentModel.name;

        text(
          recommendation,
          21, y + 28, 11, green, true, 165
        );

        text(
          Number(workload.requests).toLocaleString("en-US") +
          " requests/month   |   " +
          workload.inputTokens +
          " input tokens   |   " +
          workload.outputTokens +
          " output tokens",
          21, y + 36, 9, muted, false, 165
        );

        card(20, y + 41, 170, 18, light);

        text("CURRENT / MO", 24, y + 48, 8, muted, true);
        text("OPTIMIZED / MO", 80, y + 48, 8, muted, true);
        text("SAVINGS / MO", 137, y + 48, 8, green, true);

        text(
          money(plan.baseline),
          24, y + 55, 12, navy, true, 49
        );

        text(
          money(plan.optimizedCost),
          80, y + 55, 12, navy, true, 49
        );

        text(
          money(plan.monthlySavings),
          137, y + 55, 12, green, true, 48
        );

        y += 70;
      });

      const totalPages = doc.getNumberOfPages();

      for (let page = 1; page <= totalPages; page++) {
        doc.setPage(page);
        footer(page, totalPages);
      }

      doc.setProperties({
        title: "TokenTrim AI Savings Report",
        subject: "AI Cost Optimization",
        author: "TokenTrim",
      });

      doc.save("TokenTrim-Savings-Report.pdf");

    } catch {
      setError(
        "Unable to generate the PDF. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 rounded-3xl bg-emerald-950 p-6 text-white md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-widest text-emerald-300">
            PERSONALIZED REPORT
          </p>

          <h3 className="mt-3 text-2xl font-bold">
            Take your savings report with you
          </h3>

          <p className="mt-3 max-w-xl text-emerald-100">
            Download your personalized AI cost dashboard,
            model recommendations and estimated savings.
          </p>

          <p className="mt-3 text-sm text-emerald-200">
            No account required. Generated on your device.
          </p>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={downloadReport}
          className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-emerald-900 transition hover:bg-emerald-100 disabled:opacity-60"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M4 16v4h16v-4" />
          </svg>

          {loading ? "Creating PDF..." : "Download PDF"}
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-red-200">
          {error}
        </p>
      )}
    </section>
  );
}