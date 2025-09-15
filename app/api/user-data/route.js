// app/api/user-data/route.js
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth/[...nextauth]/route";

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Return some user-specific data
  return NextResponse.json({
    message: "This is protected data",
    user: { email: session.user.email, role: session.user.role },
    timestamp: Date.now(),
  });
}
