"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type Props = {
  getReportId: () => Promise<string>;
  monthlySavings: number;
};

const inputStyle =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600";

export default function LeadForm({
  getReportId,
  monthlySavings,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const highSavings = monthlySavings > 1000;
  const lowSavings = monthlySavings < 50;

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const reportId = await getReportId();

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reportId,
          email: form.get("email"),
          company: form.get("company") || "",
          role: form.get("role") || "",
          spendBand: form.get("spendBand") || "",
          intent: form.get("intent") || "report",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to save your request."
        );
      }

      setMessage(data.message);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
      <h3 className="text-2xl font-bold text-slate-900">
        {highSavings
          ? "Explore your savings with Meterline"
          : lowSavings
            ? "Your estimated savings are below $50 per month"
            : "Save your savings report"}
      </h3>

      <p className="mt-3 text-slate-600">
        {highSavings
          ? "Your estimated savings exceed $1,000 per month. Request a call with Meterline to explore committed API capacity and potential volume discounts."
          : lowSavings
            ? "Your potential savings are limited at current prices. Register your interest to receive future price-drop alerts for your stack."
            : "Register your report details. You can also download your PDF or create a shareable link without registering."}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <label className="block text-sm font-medium">
          Email address *
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            className={inputStyle}
          />
        </label>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Company (optional)
            <input
              name="company"
              maxLength={120}
              autoComplete="organization"
              placeholder="Company name"
              className={inputStyle}
            />
          </label>

          <label className="block text-sm font-medium">
            Role (optional)
            <input
              name="role"
              maxLength={80}
              placeholder="Founder, Developer, CTO..."
              className={inputStyle}
            />
          </label>
        </div>

        <label className="block text-sm font-medium">
          Monthly AI spend (optional)
          <select name="spendBand" className={inputStyle}>
            <option value="">Prefer not to say</option>
            <option value="under-100">Under $100</option>
            <option value="100-500">$100 - $500</option>
            <option value="500-1000">$500 - $1,000</option>
            <option value="1000-5000">$1,000 - $5,000</option>
            <option value="5000-plus">Above $5,000</option>
          </select>
        </label>

        {highSavings && (
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="intent"
              value="call"
              className="h-5 w-5 accent-emerald-700"
            />
            Request a call with Meterline
          </label>
        )}

        {lowSavings && (
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="intent"
              value="price_alert"
              className="h-5 w-5 accent-emerald-700"
            />
            Tell me when prices drop for my stack
          </label>
        )}

        <p className="text-sm text-slate-500">
          We store your contact details and report to process
          your request. Anyone with the report link can view
          your usage and savings. Contact details stay private. Automatic emails are currently disabled. Consultation and alert requests are recorded for follow-up.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-emerald-700 px-8 py-4 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save my request"}
        </button>

        {message && (
          <p role="status" className="font-medium text-emerald-700">
            {message}
          </p>
        )}

        {error && (
          <p role="alert" className="font-medium text-red-700">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
