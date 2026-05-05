import { NextRequest, NextResponse } from "next/server";

const BASE = process.env.DJANGO_API_URL!;
const TOKEN = process.env.DJANGO_API_TOKEN!;

export async function GET() {
  const res = await fetch(`${BASE}/api/categories/`, {
    headers: { Authorization: `Token ${TOKEN}` },
    cache: "no-store",
  });
  const data = await res.json();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const res = await fetch(`${BASE}/api/categories/`, {
    method: "POST",
    headers: { Authorization: `Token ${TOKEN}` },
    body: formData,
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
