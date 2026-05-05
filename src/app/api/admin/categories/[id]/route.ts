import { NextRequest, NextResponse } from "next/server";

const BASE = process.env.DJANGO_API_URL!;
const TOKEN = process.env.DJANGO_API_TOKEN!;
const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Token ${TOKEN}`,
});

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await fetch(`${BASE}/api/categories/${id}/`, {
    method: "DELETE",
    headers: headers(),
  });
  return NextResponse.json({ ok: true });
}
