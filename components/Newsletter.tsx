"use client";
import { useState } from "react";

export function Newsletter() {
  const [state, setState] = useState<{ status: "idle" | "sending" | "ok" | "error"; message?: string }>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState({ status: "sending" });
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    const body = res ? await res.json().catch(() => ({})) : {};
    setState(res?.ok ? { status: "ok", message: "You're in. See you Sunday." } : { status: "error", message: body.error ?? "Something went wrong. Please try again." });
  }

  return (
    <div className="wrap">
      <div className="news">
        <div>
          <div className="eyebrow" style={{ color: "var(--accent-ink)", opacity: 0.7 }}>Newsletter</div>
          <h2 className="display">The Weekly Bell.</h2>
        </div>
        <div>
          <p style={{ marginBottom: 18, fontWeight: 500 }}>
            New coaches near you, upcoming competitions and certifications, one technique tip and one coach worth knowing. Every Sunday.
          </p>
          <form onSubmit={onSubmit}>
            <input name="email" type="email" required placeholder="you@email.com" aria-label="Email address" />
            <button className="btn" disabled={state.status === "sending"}>
              {state.status === "sending" ? "Joining…" : "Subscribe"}
            </button>
          </form>
          {state.message && <p className="msg" role="status">{state.message}</p>}
        </div>
      </div>
    </div>
  );
}
