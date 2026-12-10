import { NextResponse } from "next/server";
import { insertRow } from "@/lib/store";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 20) : []);

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot field filled in: almost certainly a bot. Pretend it worked.
  if (str(b.company_url, 300)) return NextResponse.json({ ok: true });

  const row = {
    kind: b.kind === "event" ? "event" : "listing",
    name: str(b.name, 120),
    type: str(b.type, 40),
    city: str(b.city, 80),
    state: str(b.state, 2).toLowerCase(),
    event_date: str(b.date, 10) || null,
    website: str(b.website, 300),
    styles: list(b.styles),
    certifications: list(b.certifications),
    description: str(b.description, 1000),
    contact_name: str(b.contact_name, 120),
    contact_email: str(b.contact_email, 200).toLowerCase(),
    claim_slug: str(b.claim, 120) || null,
    plan_interest: str(b.plan, 20) || null,
  };

  if (!row.name || !row.type || !row.contact_name || !EMAIL.test(row.contact_email)) {
    return NextResponse.json({ error: "Please fill in the name, type and your contact details." }, { status: 400 });
  }
  if (row.website && !/^https?:\/\//i.test(row.website)) {
    return NextResponse.json({ error: "Website must start with http:// or https://" }, { status: 400 });
  }

  const result = await insertRow("submissions", row);
  if (!result.stored) {
    return NextResponse.json(
      { error: result.reason === "not-configured" ? "Submissions open soon. Check back shortly!" : "Couldn't save your submission. Please try again." },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
