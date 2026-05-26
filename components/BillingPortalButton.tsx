"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export function BillingPortalButton() {
  const [customerId, setCustomerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function openPortal() {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/stripe/create-customer-portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId })
      });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Billing portal access is not available yet.");
      }

      window.location.assign(data.url);
    } catch (portalError) {
      setMessage(portalError instanceof Error ? portalError.message : "Billing portal access is not available yet.");
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
      <label htmlFor="stripeCustomerId" className="field-label">Stripe customer ID, if provided</label>
      <input
        id="stripeCustomerId"
        value={customerId}
        onChange={(event) => setCustomerId(event.target.value)}
        className="input-field mt-2"
        placeholder="cus_..."
      />
      <button
        type="button"
        onClick={openPortal}
        disabled={loading}
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-black text-white transition hover:border-electric/50 hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        Open Billing Portal
      </button>
      {message ? <p className="mt-4 rounded-lg border border-amber/25 bg-amber/10 p-3 text-sm text-amber">{message}</p> : null}
    </div>
  );
}
