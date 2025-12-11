// app/api/gigs/route.ts
import { NextResponse } from "next/server";

const BACKEND_BASE = "http://localhost:8000";

// 🔹 GET: used by profile-based demo (/gigs?profile=cindy&limit=10)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const profile = searchParams.get("profile") ?? "cindy";
    const limit = searchParams.get("limit") ?? "10";

    const backendUrl = `${BACKEND_BASE}/gigs?profile=${encodeURIComponent(
      profile
    )}&limit=${encodeURIComponent(limit)}`;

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
  } catch (err) {
    console.error("GET /api/gigs error:", err);
    return NextResponse.json(
      { error: "Unexpected error in /api/gigs GET" },
      { status: 500 }
    );
  }
}

// 🔹 POST: optional, for advanced JSON profile search (/gigs/search)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const backendUrl = `${BACKEND_BASE}/gigs/search`;

    const res = await fetch(backendUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "GigAgent backend error", status: res.status },
        { status: 500 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("POST /api/gigs error:", err);
    return NextResponse.json(
      { error: "Unexpected error in /api/gigs POST" },
      { status: 500 }
    );
  }
}
