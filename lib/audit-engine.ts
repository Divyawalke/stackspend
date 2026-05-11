export type AuditInput = {
  tool: string;
  plan: string;
  monthlySpend: number;
  seats: number;
  teamSize: number;
  useCase: string;
};

export type AuditRecommendation = {
  tool: string;
  issue: string;
  recommendation: string;
  monthlySavings: number;
};

export function runAudit(
  data: AuditInput
): AuditRecommendation[] {
  const recommendations: AuditRecommendation[] = [];

  // CHATGPT RULES
  if (
    data.tool === "ChatGPT" &&
    data.plan.toLowerCase() === "team" &&
    data.seats <= 3
  ) {
    recommendations.push({
      tool: "ChatGPT",
      issue: "Small teams may not need Team plan",
      recommendation: "Switch to ChatGPT Plus",
      monthlySavings: 30,
    });
  }

  // CURSOR RULES
  if (
    data.tool === "Cursor" &&
    data.plan.toLowerCase() === "business" &&
    data.seats <= 5
  ) {
    recommendations.push({
      tool: "Cursor",
      issue: "Business plan may be excessive",
      recommendation: "Downgrade to Cursor Pro",
      monthlySavings: 40,
    });
  }

  // CLAUDE RULES
  if (
    data.tool === "Claude" &&
    data.monthlySpend > 200
  ) {
    recommendations.push({
      tool: "Claude",
      issue: "High API spend detected",
      recommendation:
        "Route lighter workloads through Gemini or OpenAI mini models",
      monthlySavings: 80,
    });
  }

  // COPILOT RULES
  if (
    data.tool === "GitHub Copilot" &&
    data.teamSize < 3 &&
    data.plan.toLowerCase() === "enterprise"
  ) {
    recommendations.push({
      tool: "GitHub Copilot",
      issue: "Enterprise plan unnecessary for small team",
      recommendation: "Switch to Copilot Business",
      monthlySavings: 25,
    });
  }

  return recommendations;
}