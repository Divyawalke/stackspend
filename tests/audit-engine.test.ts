import { describe, expect, it } from "vitest";
import { runAudit } from "../lib/audit-engine";

describe("Audit Engine", () => {
  it("detects unnecessary ChatGPT Team plan", () => {
    const results = runAudit({
      tool: "ChatGPT",
      plan: "team",
      monthlySpend: 100,
      seats: 2,
      teamSize: 2,
      useCase: "Coding",
    });

    expect(results[0].monthlySavings).toBe(30);
  });

  it("detects excessive Cursor Business usage", () => {
    const results = runAudit({
      tool: "Cursor",
      plan: "business",
      monthlySpend: 200,
      seats: 3,
      teamSize: 3,
      useCase: "Coding",
    });

    expect(results[0].monthlySavings).toBe(40);
  });

  it("detects high Claude API spend", () => {
    const results = runAudit({
      tool: "Claude",
      plan: "API",
      monthlySpend: 400,
      seats: 5,
      teamSize: 5,
      useCase: "Research",
    });

    expect(results[0].monthlySavings).toBe(80);
  });

  it("returns no recommendations for optimized stack", () => {
    const results = runAudit({
      tool: "ChatGPT",
      plan: "Plus",
      monthlySpend: 20,
      seats: 1,
      teamSize: 1,
      useCase: "Writing",
    });

    expect(results.length).toBe(0);
  });

  it("detects Copilot Enterprise overspend", () => {
    const results = runAudit({
      tool: "GitHub Copilot",
      plan: "enterprise",
      monthlySpend: 100,
      seats: 2,
      teamSize: 2,
      useCase: "Coding",
    });

    expect(results[0].monthlySavings).toBe(25);
  });
});