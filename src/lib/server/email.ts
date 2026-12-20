import "server-only";
import { Resend } from "resend";

type ReportEmail = {
  email: string;
  reportId: string;
  annualSavings: number;
};

export async function sendReportEmail({
  email,
  reportId,
  annualSavings,
}: ReportEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!apiKey || !sender || !appUrl) {
    throw new Error("Email configuration is missing.");
  }

  const resend = new Resend(apiKey);

  const reportUrl = new URL(
    `/report/${encodeURIComponent(reportId)}`,
    appUrl
  ).toString();

  const savings = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(annualSavings);

  const { data, error } = await resend.emails.send({
    from: `TokenTrim <${sender}>`,
    to: email,
    subject: "Your TokenTrim AI savings report",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px">
        <h1 style="color:#047857">TokenTrim</h1>

        <h2>Your AI savings report is ready</h2>

        <p>Estimated annual savings</p>

        <h1 style="color:#047857">${savings}</h1>

        <p>
          Explore your recommended models and
          potential cost reductions.
        </p>

        <a href="${reportUrl}"
          style="display:inline-block;background:#047857;
          color:white;padding:14px 24px;
          border-radius:10px;text-decoration:none">
          View your report
        </a>

        <p style="margin-top:30px;color:#64748b;font-size:13px">
          Anyone with this link can view your report.
          Actual savings depend on usage and model pricing.
        </p>
      </div>
    `,
    text: `Estimated annual savings: ${savings}.
View your report: ${reportUrl}`,
  });

  if (error || !data) {
    throw new Error("Email delivery failed.");
  }

  return data.id;
}
