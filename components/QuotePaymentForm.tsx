"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import type { QuoteTokenPayload } from "@/lib/quote-token";
import { formatCurrency } from "@/lib/payment-utils";

type QuotePaymentFormProps = {
  token: string;
  quote: QuoteTokenPayload;
};

export function QuotePaymentForm({ token, quote }: QuotePaymentFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startQuoteCheckout() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/stripe/create-quote-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token })
      });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start quote checkout.");
      }

      window.location.assign(data.url);
    } catch (quoteError) {
      setError(quoteError instanceof Error ? quoteError.message : "Unable to start quote checkout.");
      setLoading(false);
    }
  }

  return (
    <article className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">Custom quote</p>
      <h2 className="mt-3 text-3xl font-black text-white">{quote.projectName}</h2>
      <p className="mt-3 text-sm leading-7 text-silver">{quote.quoteDescription}</p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
          <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Customer</dt>
          <dd className="mt-2 text-sm font-bold text-white">{quote.customerName}</dd>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
          <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Amount</dt>
          <dd className="mt-2 text-sm font-bold text-white">{formatCurrency(quote.amountCents, quote.currency)}</dd>
        </div>
      </dl>
      {error ? <p className="mt-5 rounded-lg border border-amber/25 bg-amber/10 p-3 text-sm text-amber">{error}</p> : null}
      <button
        type="button"
        onClick={startQuoteCheckout}
        disabled={loading}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric via-silver to-volt px-5 py-3 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        Pay Quote with Stripe
      </button>
    </article>
  );
}
