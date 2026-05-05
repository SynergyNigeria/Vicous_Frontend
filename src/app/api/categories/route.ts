import { NextResponse } from "next/server";

const DJANGO = process.env.DJANGO_API_URL ?? "http://localhost:8000";

export async function GET() {
  const res = await fetch(`${DJANGO}/api/categories/`, { cache: "no-store" });
  const data = await res.json();
  return NextResponse.json(data);
}
