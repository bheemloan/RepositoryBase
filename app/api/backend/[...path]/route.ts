import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL;

const ALLOWED_ENDPOINTS = [
  "api/core/Otpsend",
  "api/core/Otpverify",
  "getuserdata",
  "userinfo",
  "fetch/lenders/list",
  "fetch/lenders/list/lenderslistSec",
];

async function handleRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  try {
    if (!BACKEND_URL) {
      return NextResponse.json(
        { message: "Backend URL is not configured" },
        { status: 500 },
      );
    }

    const { path } = await context.params;
    const endpoint = path.join("/");

    // Only allow predefined backend endpoints
    if (!ALLOWED_ENDPOINTS.includes(endpoint)) {
      return NextResponse.json(
        { message: "Invalid API endpoint" },
        { status: 404 },
      );
    }

    const body = await req.json();

    const backendResponse = await fetch(`${BACKEND_URL}/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await backendResponse.json().catch(() => ({
      message: "Invalid backend response",
    }));

    return NextResponse.json(data, {
      status: backendResponse.status,
    });
  } catch (error) {
    console.error("Backend Proxy Error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return handleRequest(req, context);
}

