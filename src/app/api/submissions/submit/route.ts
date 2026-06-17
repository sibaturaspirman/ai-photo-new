import { NextRequest, NextResponse } from "next/server";

const SUBMISSION_API_URL =
  process.env.SUBMISSION_API_URL ?? "https://grvty.id/v1/submissions/submit";
const SUBMISSION_API_KEY = process.env.SUBMISSION_API_KEY ?? "";

export async function POST(request: NextRequest) {
  if (!SUBMISSION_API_KEY) {
    return NextResponse.json(
      { error: "SUBMISSION_API_KEY is not configured" },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();

    const response = await fetch(SUBMISSION_API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": SUBMISSION_API_KEY,
      },
      body: JSON.stringify(body),
    });

    const text = await response.text();
    let data: unknown = text;

    try {
      data = JSON.parse(text);
    } catch {
      // keep raw text response
    }

    return NextResponse.json(
      { status: response.status, data },
      { status: response.ok ? 200 : response.status },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to submit",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
