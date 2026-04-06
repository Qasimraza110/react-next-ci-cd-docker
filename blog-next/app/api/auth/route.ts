import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  if (username === "admin" && password === "123") {
    return NextResponse.json({ token: "secret" });
  }

  return NextResponse.json({ error: "Invalid" }, { status: 401 });
}