"use client";
import { useState } from "react";
import { styles } from "@/lib/data/styles";
import { certifications } from "@/lib/data/certifications";
import { STATES } from "@/lib/site";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

export function AddListingForm({ kind, claim, plan }: { kind: "listing" | "event"; claim: string; plan: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = { kind, claim: claim || null, plan: plan || null };
    for (const key of new Set(fd.keys())) {
      const all = fd.getAll(key);
      payload[key] = ["styles", "certifications"].includes(key) ? all : all[0];
    }
    setStatus({ kind: "sending" });
    const res = await fetch("/api/submissions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) }).catch(() => null);
    const body = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setStatus({ kind: "ok", message: "Thanks! We'll review your submission and email you when it's live." });
      e.currentTarget?.reset?.();
    } else {
      setStatus({ kind: "error", message: body.error ?? "Something went wrong. Please try again." });
    }
  }

  if (status.kind === "ok") return <div className="notice ok" role="status">{status.message}</div>;

  return (
    <form className="form" onSubmit={onSubmit}>
      {claim && <div className="notice">You&apos;re claiming <b>{claim}</b>. We&apos;ll email you to confirm you own this business.</div>}
      {plan && <div className="notice">You&apos;re joining the <b>{plan === "featured" ? "Featured" : "Pro"}</b> waitlist. Founding members lock in $19/month for life. No payment now.</div>}

      <div className="form-grid">
        <label>{kind === "event" ? "Event name" : "Business or coach name"}<input className="input" name="name" required maxLength={120} /></label>
        {kind === "event" ? (
          <label>Event type
            <select className="input" name="type" required defaultValue="">
              <option value="" disabled>Choose…</option>
              <option value="competition">Competition</option>
              <option value="certification">Certification</option>
              <option value="workshop">Workshop</option>
            </select>
          </label>
        ) : (
          <label>Type
            <select className="input" name="type" required defaultValue="">
              <option value="" disabled>Choose…</option>
              <option value="gym">Gym / studio</option>
              <option value="coach">Coach</option>
              <option value="club">Kettlebell sport club</option>
              <option value="online">Online coaching only</option>
            </select>
          </label>
        )}
      </div>

      <div className="form-grid">
        <label>City<input className="input" name="city" required={kind === "event"} maxLength={80} /></label>
        <label>State
          <select className="input" name="state" defaultValue="">
            <option value="">{kind === "event" ? "Choose…" : "Online only / choose…"}</option>
            {Object.entries(STATES).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
        </label>
      </div>

      {kind === "event" && <label>Date<input className="input" type="date" name="date" required /></label>}

      <label>Website or booking link<span className="hint">Optional</span><input className="input" name="website" type="url" placeholder="https://" maxLength={300} /></label>

      {kind === "listing" && (
        <>
          <fieldset style={{ border: "none" }}>
            <legend className="legend">Styles you teach</legend>
            <div className="checks">
              {styles.map((s) => <label key={s.slug}><input type="checkbox" name="styles" value={s.slug} />{s.name}</label>)}
            </div>
          </fieldset>
          <fieldset style={{ border: "none" }}>
            <legend className="legend">Certifications <span className="hint">We&apos;ll ask for proof before showing a badge</span></legend>
            <div className="checks">
              {certifications.map((c) => <label key={c.code}><input type="checkbox" name="certifications" value={c.code} />{c.code}</label>)}
            </div>
          </fieldset>
        </>
      )}

      <label>Short description<span className="hint">What makes your training worth finding?</span><textarea className="input" name="description" rows={4} maxLength={1000} /></label>

      <div className="form-grid">
        <label>Your name<input className="input" name="contact_name" required maxLength={120} /></label>
        <label>Your email<span className="hint">Never shown publicly</span><input className="input" name="contact_email" type="email" required maxLength={200} /></label>
      </div>

      {/* Honeypot: real people leave this empty */}
      <input type="text" name="company_url" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />

      {status.kind === "error" && <div className="notice err" role="alert">{status.message}</div>}
      <button className="btn btn-primary" disabled={status.kind === "sending"} style={{ alignSelf: "flex-start" }}>
        {status.kind === "sending" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
