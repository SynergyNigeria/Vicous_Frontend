import { NextRequest, NextResponse } from "next/server";

const BASE = process.env.DJANGO_API_URL!;
const TOKEN = process.env.DJANGO_API_TOKEN!;

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const formData = await req.formData();
  const res = await fetch(`${BASE}/api/products/${id}/`, {
    method: "PATCH",
    headers: { Authorization: `Token ${TOKEN}` },
    body: formData,
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await fetch(`${BASE}/api/products/${id}/`, {
    method: "DELETE",
    headers: { Authorization: `Token ${TOKEN}` },
  });
  return NextResponse.json({ ok: true });
}
