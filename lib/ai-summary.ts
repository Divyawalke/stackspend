import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

type Recommendation = {
  title?: string;
  description?: string;
  monthlySavings?: number;
};

export async function generateAISummary(
  recommendations: Recommendation[]
) {
  try {
    const prompt = `
You are an AI infrastructure cost consultant.

Analyze these audit recommendations and generate a concise,
professional 100-word summary.

Recommendations:
${JSON.stringify(recommendations, null, 2)}

Requirements:
- Be concise
- Sound like a startup consultant
- Mention overspending patterns
- Mention optimization opportunities
- Keep it under 120 words
`;

    const response =
      await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      });

    return (
      response.choices[0].message.content ||
      "We identified several opportunities to optimize your AI spending."
    );
  } catch (error) {
    console.error(error);

    return "Your AI stack shows opportunities for cost optimization and better plan alignment based on your current usage.";
  }
}