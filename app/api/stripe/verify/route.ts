import Stripe from "stripe";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { session_id } = await req.json();

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Missing STRIPE_SECRET_KEY" }, { status: 500 });
  }
  if (!session_id) {
    return NextResponse.json({ error: "Missing session_id" }, { status: 400 });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-01-28.clover",
  });

  const session = await stripe.checkout.sessions.retrieve(session_id);

  if (session.payment_status !== "paid") {
    return NextResponse.json({ ok: false, status: session.payment_status });
  }

  // Set a simple premium cookie (MVP). Later we’ll replace this with a real user DB + webhook.
  const res = NextResponse.json({ ok: true });
  res.cookies.set("premium", "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: false, // set true on Railway/https later
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}