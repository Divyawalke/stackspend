"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { runAudit } from "@/lib/audit-engine";
import { v4 as uuidv4 } from "uuid";

export default function AuditForm() {
  const [tool, setTool] = useState("");
  const [plan, setPlan] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("");
  const [seats, setSeats] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");

  // LOADING STATE
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // LOAD SAVED DATA
  useEffect(() => {
    const savedData = localStorage.getItem("audit-form");

    if (savedData) {
      const parsed = JSON.parse(savedData);

      setTool(parsed.tool || "");
      setPlan(parsed.plan || "");
      setMonthlySpend(parsed.monthlySpend || "");
      setSeats(parsed.seats || "");
      setTeamSize(parsed.teamSize || "");
      setUseCase(parsed.useCase || "");
    }
  }, []);

  // SAVE DATA
  useEffect(() => {
    const formData = {
      tool,
      plan,
      monthlySpend,
      seats,
      teamSize,
      useCase,
    };

    localStorage.setItem("audit-form", JSON.stringify(formData));
  }, [tool, plan, monthlySpend, seats, teamSize, useCase]);

  // RUN AUDIT + CREATE SHAREABLE URL
  const handleAudit = () => {
    // VALIDATION
    if (!tool || !plan || !monthlySpend) {
      alert("Please complete all required fields");

      return;
    }

    setLoading(true);

    const auditResults = runAudit({
      tool,
      plan,
      monthlySpend: Number(monthlySpend),
      seats: Number(seats),
      teamSize: Number(teamSize),
      useCase,
    });

    const auditId = uuidv4();

    const auditData = {
      id: auditId,
      tool,
      plan,
      monthlySpend,
      seats,
      teamSize,
      useCase,
      results: auditResults,
    };

    // SAVE CURRENT AUDIT
    localStorage.setItem(
      `audit-${auditId}`,
      JSON.stringify(auditData)
    );

    // SAVE FOR RESULTS PAGE
    localStorage.setItem(
      "audit-results",
      JSON.stringify(auditResults)
    );

    // REDIRECT TO PUBLIC AUDIT PAGE
    router.push(`/audit/${auditId}`);
  };

  return (
    <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-8">
      <h2 className="mb-6 text-3xl font-bold">
        Run Your Free AI Spend Audit
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {/* TOOL */}
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            AI Tool
          </label>

          <select
            value={tool}
            onChange={(e) => setTool(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black p-3"
          >
            <option value="">Select Tool</option>
            <option>ChatGPT</option>
            <option>Claude</option>
            <option>Cursor</option>
            <option>GitHub Copilot</option>
            <option>Gemini</option>
          </select>
        </div>

        {/* PLAN */}
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Current Plan
          </label>

          <input
            type="text"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            placeholder="Ex: Team"
            className="w-full rounded-xl border border-white/10 bg-black p-3"
          />
        </div>

        {/* MONTHLY SPEND */}
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Monthly Spend ($)
          </label>

          <input
            type="number"
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(e.target.value)}
            placeholder="100"
            className="w-full rounded-xl border border-white/10 bg-black p-3"
          />
        </div>

        {/* SEATS */}
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Number of Seats
          </label>

          <input
            type="number"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            placeholder="5"
            className="w-full rounded-xl border border-white/10 bg-black p-3"
          />
        </div>

        {/* TEAM SIZE */}
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Team Size
          </label>

          <input
            type="number"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            placeholder="10"
            className="w-full rounded-xl border border-white/10 bg-black p-3"
          />
        </div>

        {/* USE CASE */}
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Primary Use Case
          </label>

          <select
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black p-3"
          >
            <option value="">Select Use Case</option>
            <option>Coding</option>
            <option>Writing</option>
            <option>Research</option>
            <option>Data Analysis</option>
            <option>Mixed</option>
          </select>
        </div>
      </div>

      {/* BUTTON */}
      <button
        onClick={handleAudit}
        disabled={loading}
        className="mt-8 w-full rounded-xl bg-white py-4 font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
      >
        {loading
          ? "Generating Audit..."
          : "Generate Audit Report"}
      </button>
    </div>
  );
}