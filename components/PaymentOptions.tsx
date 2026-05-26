"use client";

import Link from "next/link";
import { useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { formatCurrency } from "@/lib/payment-utils";

type CheckoutState = {
  customerName: string;
  customerEmail: string;
  projectName: string;
  hours: number;
};

const initialState: CheckoutState = {
  customerName: "",
  customerEmail: "",
  projectName: "",
  hours: 1
};

export function PaymentOptions() {
  const [form, setForm] = useState(initialState);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout(serviceId: string) {
    setError(null);

    if (!form.customerName.trim() || !form.customerEmail.trim() || !form.projectName.trim()) {
      setError("Enter your name, email, and project name before starting checkout.");
      return;
    }

    setActiveServiceId(serviceId);

    try {
      const response = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          quantity: form.hours,
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          projectName: form.projectName
        })
      });

      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start Stripe Checkout.");
      }

      window.location.assign(data.url);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Unable to start Stripe Checkout.");
      setActiveServiceId(null);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <aside className="h-fit rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
        <CreditCard className="h-8 w-8 text-electric" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-black text-white">Checkout Details</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          Payments are processed securely through Stripe. Torey Hancock can review completed project payments from
          the owner dashboard.
        </p>
        <div className="mt-6 grid gap-4">
          <div>
            <label htmlFor="paymentCustomerName" className="field-label">Customer name</label>
            <input
              id="paymentCustomerName"
              value={form.customerName}
              onChange={(event) => setForm((current) => ({ ...current, customerName: event.target.value }))}
              className="input-field mt-2"
            />
          </div>
          <div>
            <label htmlFor="paymentCustomerEmail" className="field-label">Customer email</label>
            <input
              id="paymentCustomerEmail"
              type="email"
              value={form.customerEmail}
              onChange={(event) => setForm((current) => ({ ...current, customerEmail: event.target.value }))}
              className="input-field mt-2"
            />
          </div>
          <div>
            <label htmlFor="paymentProjectName" className="field-label">Project name</label>
            <input
              id="paymentProjectName"
              value={form.projectName}
              onChange={(event) => setForm((current) => ({ ...current, projectName: event.target.value }))}
              className="input-field mt-2"
            />
          </div>
        </div>
        {error ? <p className="mt-4 rounded-lg border border-amber/25 bg-amber/10 p-3 text-sm text-amber">{error}</p> : null}
      </aside>

      <div className="grid gap-5 md:grid-cols-2">
        {siteConfig.paymentConfig.services.map((service) => {
          const isHourly = service.type === "hourly";
          const isLoading = activeServiceId === service.id;
          const canPay = typeof service.amountCents === "number";
          const hourlyQuantities = "allowedQuantities" in service ? service.allowedQuantities || [] : [];

          return (
            <article key={service.id} className="flex h-full flex-col rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">
                  {canPay ? formatCurrency(service.amountCents) : "Quote required"}
                </p>
                <h3 className="mt-3 text-xl font-black text-white">{service.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{service.description}</p>
                {isHourly && hourlyQuantities.length ? (
                  <div className="mt-5">
                    <label htmlFor="hourQuantity" className="field-label">Hours</label>
                    <select
                      id="hourQuantity"
                      value={form.hours}
                      onChange={(event) => setForm((current) => ({ ...current, hours: Number(event.target.value) }))}
                      className="input-field mt-2"
                    >
                      {hourlyQuantities.map((quantity) => (
                        <option key={quantity} value={quantity}>{quantity} hour{quantity > 1 ? "s" : ""}</option>
                      ))}
                    </select>
                    <p className="mt-2 text-xs leading-5 text-muted">
                      Hourly target range: {siteConfig.hourlyRange}/hour. Checkout uses the configured default rate.
                    </p>
                  </div>
                ) : null}
              </div>
              <div className="mt-6">
                {canPay ? (
                  <button
                    type="button"
                    onClick={() => startCheckout(service.id)}
                    disabled={Boolean(activeServiceId)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric via-silver to-volt px-5 py-3 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                    Pay with Stripe
                  </button>
                ) : (
                  <Link
                    href="/request"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-black text-white transition hover:border-electric/50 hover:bg-white/[0.1]"
                  >
                    Request Quote
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
