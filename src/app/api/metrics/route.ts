import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { users, revenue, api_requests, active_users } = body as {
      users: number;
      revenue: number;
      api_requests: number;
      active_users?: number;
    };

    if (
      typeof users !== "number" ||
      typeof revenue !== "number" ||
      typeof api_requests !== "number"
    ) {
      return NextResponse.json(
        { error: "users, revenue and api_requests are required numbers" },
        { status: 400 }
      );
    }

    const { error } = await supabase.from("metrics").insert({
      users,
      revenue,
      api_requests,
      active_users: active_users ?? users
    });

    if (error) {
      console.error("Error inserting metrics", error);
      return NextResponse.json(
        { error: "Failed to store metrics" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error in /api/metrics", err);
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}

