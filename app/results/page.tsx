"use client";

import { useEffect, useState } from "react";

type Recommendation = {
  tool: string;
  issue: string;
  recommendation: string;
  monthlySavings: number;
};

export default function ResultsPage() {
  const [results, setResults] = useState<Recommendation[]>([]);
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const savedResults = localStorage.getItem("audit-results");

    if (savedResults) {
      const parsedResults = JSON.parse(savedResults);

      setResults(parsedResults);

      // FETCH AI SUMMARY
      fetch("/api/summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recommendations: parsedResults,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          setSummary(data.summary);
        })
        .catch(() => {
          setSummary(
            "Your AI stack shows opportunities for cost optimization and better plan alignment based on your current usage."
          );
        });
    }
  }, []);

  const totalMonthlySavings = results.reduce(
    (sum, item) => sum + item.monthlySavings,
    0
  );

  const totalAnnualSavings = totalMonthlySavings * 12;

  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        {/* HERO */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10">
          <p className="text-sm uppercase tracking-wide text-gray-400">
            Audit Summary
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            ${totalMonthlySavings}/month savings found
          </h1>

          <p className="mt-4 text-xl text-gray-300">
            Estimated annual savings:
            <span className="font-semibold text-white">
              {" "}
              ${totalAnnualSavings}
            </span>
          </p>

          {/* AI SUMMARY */}
          {summary && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold">
                AI Spend Analysis
              </h3>

              <p className="mt-3 leading-7 text-gray-300">
                {summary}
              </p>
            </div>
          )}

          {/* HIGH SAVINGS CTA */}
          {totalMonthlySavings > 500 ? (
            <div className="mt-8 rounded-2xl border border-green-500/20 bg-green-500/10 p-6">
              <h3 className="text-2xl font-bold text-green-400">
                Significant savings opportunity detected
              </h3>

              <p className="mt-2 text-gray-300">
                Credex may help reduce your AI infrastructure costs even
                further through discounted credits and enterprise pricing.
              </p>

              <button className="mt-5 rounded-xl bg-green-500 px-6 py-3 font-semibold text-black">
                Book Credex Consultation
              </button>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
              <h3 className="text-2xl font-bold text-blue-400">
                Your AI spending looks healthy
              </h3>

              <p className="mt-2 text-gray-300">
                We found limited optimization opportunities at the moment.
              </p>
            </div>
          )}
        </div>

        {/* RECOMMENDATIONS */}
        <div className="mt-10 space-y-6">
          {results.map((item, index) => (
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

          {results.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
              <h2 className="text-2xl font-bold">
                No major savings found
              </h2>

              <p className="mt-3 text-gray-400">
                Your current AI stack already appears reasonably optimized.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}