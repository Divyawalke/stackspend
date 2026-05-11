"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LeadForm() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!email) {
      alert("Email is required");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("leads")
      .insert([
        {
          email,
          company,
          role,
          team_size: Number(teamSize),
        },
      ]);

    // HANDLE DATABASE ERROR
    if (error) {
      console.error(error);

      setLoading(false);

      alert(error.message);

      return;
    }

    // SEND TRANSACTIONAL EMAIL
    try {
      await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });
    } catch (error) {
      console.error(error);
    }

    setLoading(false);

    setSuccess(true);

    setEmail("");
    setCompany("");
    setRole("");
    setTeamSize("");
  };

  return (
    <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8">
      <h2 className="text-3xl font-bold">
        Save Your Audit Report
      </h2>

      <p className="mt-3 text-gray-400">
        Get your audit emailed to you and receive future optimization insights.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        <input
          type="text"
          placeholder="Your Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        <input
          type="number"
          placeholder="Team Size"
          value={teamSize}
          onChange={(e) => setTeamSize(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-6 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Audit"}
      </button>

      {success && (
        <p className="mt-4 text-green-400">
          Audit saved successfully! Check your email.
        </p>
      )}
    </div>
  );
}