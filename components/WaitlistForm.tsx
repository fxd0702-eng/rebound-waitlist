"use client";

import { useState } from "react";

const CITIES = ["Toronto", "Montréal", "Vancouver", "Calgary", "Ottawa", "Other"];

export default function WaitlistForm({ variant = "light" }: { variant?: "light" | "onDark" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [alreadyIn, setAlreadyIn] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      firstName: data.get("firstName"),
      email: data.get("email"),
      city: data.get("city"),
      age: data.get("age"),
      source: typeof document !== "undefined" ? new URLSearchParams(window.location.search).get("src") : null,
    };

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Something went wrong.");
        setStatus("idle");
        return;
      }
      setAlreadyIn(Boolean(json.alreadyIn));
      setStatus("done");
    } catch {
      setError("Network error. Try again in a moment.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="form-card">
        <div className="form-success">
          <div className="big">You&apos;re on the list. 💔</div>
          <p className="serif">
            {alreadyIn ? "You were already in — no double heartbreak." : "Your ex would hate this."}
          </p>
          <p style={{ marginTop: 10 }}>
            We&apos;ll text you the second Rebound opens in your city. Now go do something spontaneous.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h3>Get early access.</h3>
      <p className="fc-sub">Freshly single? Skip the line. Be first in when we launch.</p>
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor={`fn-${variant}`}>First name</label>
          <input id={`fn-${variant}`} name="firstName" type="text" placeholder="Alex" required maxLength={60} autoComplete="given-name" />
        </div>
        <div className="field">
          <label htmlFor={`em-${variant}`}>Email</label>
          <input id={`em-${variant}`} name="email" type="email" placeholder="you@email.com" required autoComplete="email" />
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor={`ct-${variant}`}>City</label>
            <select id={`ct-${variant}`} name="city" defaultValue="Toronto">
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor={`ag-${variant}`}>Age</label>
            <input id={`ag-${variant}`} name="age" type="number" inputMode="numeric" placeholder="27" min={18} max={99} />
          </div>
        </div>
        <button className="btn big" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Joining…" : "Join the waitlist"}
        </button>
        {error && <div className="form-msg err">{error}</div>}
        <p className="form-note">No spam. Just one text when Rebound opens near you. 18+.</p>
      </form>
    </div>
  );
}
