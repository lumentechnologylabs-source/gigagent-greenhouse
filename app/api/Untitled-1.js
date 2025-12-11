import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const profile = searchParams.get("profile") ?? "cindy";
    const limit = searchParams.get("limit") ?? "10";

    // GigAgent backend URL (FastAPI)
    const backendUrl = `http://localhost:8000/gigs?profile=${profile}&limit=${limit}`;

    const res = await fetch(backendUrl, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "GigAgent backend error", status: res.status },
        { status: 500 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("GigAgent proxy error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
