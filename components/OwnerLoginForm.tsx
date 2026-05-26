"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Loader2 } from "lucide-react";

export function OwnerLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetch("/api/owner/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      setError("Invalid owner login credentials.");
      setLoading(false);
      return;
    }

    router.push("/owner/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow sm:p-8">
      <LockKeyhole className="h-8 w-8 text-electric" aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-black text-white">Owner Login</h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        This area is only for Torey Hancock. Payment records and Stripe project details are not public.
      </p>
      <div className="mt-6 grid gap-5">
        <div>
          <label htmlFor="ownerEmail" className="field-label">Email</label>
          <input
            id="ownerEmail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="input-field mt-2"
            required
          />
        </div>
        <div>
          <label htmlFor="ownerPassword" className="field-label">Password</label>
          <input
            id="ownerPassword"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="input-field mt-2"
            required
          />
        </div>
      </div>
      {error ? <p className="mt-4 rounded-lg border border-amber/25 bg-amber/10 p-3 text-sm text-amber">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric via-silver to-volt px-5 py-3 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        Log In
      </button>
    </form>
  );
}
