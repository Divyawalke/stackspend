"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import LeadForm from "@/components/lead-form";

type Recommendation = {
  tool: string;
  issue: string;
  recommendation: string;
  monthlySavings: number;
};

type AuditData = {
  id: string;
  tool: string;
  plan: string;
  monthlySpend: string;
  seats: string;
  teamSize: string;
  useCase: string;
  results: Recommendation[];
};

export default function PublicAuditPage() {
  const params = useParams();

  const [audit, setAudit] = useState<AuditData | null>(
    null
  );

  useEffect(() => {
    if (!params?.id) return;

    const savedAudit = localStorage.getItem(
      `audit-${params.id}`
    );

    if (savedAudit) {
      setAudit(JSON.parse(savedAudit));
    }
  }, [params]);

  if (!audit) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p>Audit not found.</p>
      </main>
    );
  }

  const totalSavings = audit.results.reduce(
    (sum, item) => sum + item.monthlySavings,
    0
  );

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        {/* HERO */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
          <p className="text-sm uppercase tracking-wide text-gray-400">
            Public AI Spend Audit
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            ${totalSavings}/month savings identified
          </h1>

          <p className="mt-4 text-gray-300">
            Tool: {audit.tool}
          </p>

          <p className="text-gray-300">
            Current Plan: {audit.plan}
          </p>

          <p className="text-gray-300">
            Team Size: {audit.teamSize}
          </p>
        </div>

        {/* RESULTS */}
        <div className="mt-10 space-y-6">
          {audit.results.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">
                    {item.tool}
                  </h2>

                  <p className="mt-2 text-red-400">
                    {item.issue}
                  </p>

                  <p className="mt-4 text-gray-300">
                    {item.recommendation}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-400">
                    Monthly Savings
                  </p>

                  <p className="text-3xl font-bold text-green-400">
                    ${item.monthlySavings}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SHARE CTA */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <h3 className="text-2xl font-bold">
            Share This Audit
          </h3>

          <p className="mt-3 text-gray-400">
            Show your team where AI spending can be optimized.
          </p>

          <div className="mt-6 flex flex-col items-center gap-4">
            <input
              type="text"
              readOnly
              value={
                typeof window !== "undefined"
                  ? window.location.href
                  : ""
              }
              className="w-full max-w-xl rounded-xl border border-white/10 bg-black p-3 text-center text-sm text-gray-300"
            />

            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    window.location.href
                  );

                  alert("Share link copied!");
                } catch (error) {
                  alert("Failed to copy link");
                }
              }}
              className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
            >
              Copy Share Link
            </button>
          </div>
        </div>

        {/* LEAD FORM */}
        <LeadForm />
      </div>
    </main>
  );
}