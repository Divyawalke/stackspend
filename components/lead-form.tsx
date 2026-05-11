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

  // HONEYPOT FIELD
  const [website, setWebsite] = useState("");

  const handleSubmit = async () => {
    // BLOCK BOTS
    if (website) {
      return;
    }

    // EMAIL VALIDATION
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email");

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
    setWebsite("");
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
        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        {/* COMPANY */}
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        {/* ROLE */}
        <input
          type="text"
          placeholder="Your Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        {/* TEAM SIZE */}
        <input
          type="number"
          placeholder="Team Size"
          value={teamSize}
          onChange={(e) => setTeamSize(e.target.value)}
          className="rounded-xl border border-white/10 bg-black p-3"
        />

        {/* HONEYPOT FIELD */}
        <input
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* BUTTON */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-6 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Audit"}
      </button>

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/10 p-4">
          <p className="font-semibold text-green-400">
            Audit saved successfully
          </p>

          <p className="mt-1 text-sm text-gray-300">
            We&apos;ve emailed your audit summary and optimization insights.
          </p>
        </div>
      )}
    </div>
  );
}