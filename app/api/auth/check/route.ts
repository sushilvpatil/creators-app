import { NextResponse } from 'next/server';

// Demo data. Replace with a real lookup — design dev-note: "check if this person already has an account".
const REGISTERED = ['aanya@example.com', '+15551234567'];

export async function POST(req: Request) {
  const { identifier } = (await req.json().catch(() => ({}))) as { identifier?: string };
  const id = (identifier || '').trim().toLowerCase();
  return NextResponse.json({ exists: REGISTERED.includes(id) });
}
