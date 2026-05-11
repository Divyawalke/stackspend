import { NextResponse } from "next/server";
import { generateAISummary } from "@/lib/ai-summary";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const summary = await generateAISummary(
      body.recommendations
    );

    return NextResponse.json({
      summary,
    });
  } catch (error) {
    return NextResponse.json(
      {
        summary:
          "We found several opportunities to optimize your AI spending.",
      },
      {
        status: 500,
      }
    );
  }
}