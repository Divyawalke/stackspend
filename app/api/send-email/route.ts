import { NextResponse } from "next/server";
import { sendAuditEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await sendAuditEmail(body.email);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}