import { NextResponse } from "next/server";
import { withErrorHandler } from "@/lib/errors";

export const POST = withErrorHandler(async (req: Request) => {
  const body = await req.json();
  const backendRes = await fetch(`${process.env.BACKEND_API_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await backendRes.json();

  return NextResponse.json(data, { status: backendRes.status });
});