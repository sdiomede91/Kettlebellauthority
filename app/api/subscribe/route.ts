import { NextResponse } from "next/server";
import { insertRow } from "@/lib/store";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const result = await insertRow("subscribers", { email, source: "website" });
  if (!result.stored) {
    return NextResponse.json(
      { error: result.reason === "not-configured" ? "Signups open soon. Check back shortly!" : "Couldn't save your signup. Please try again." },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
