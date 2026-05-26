"use client";

import { useRouter } from "next/navigation";

export function OwnerLogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/owner/logout", { method: "POST" });
    router.push("/owner/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      className="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white transition hover:border-electric/50 hover:bg-white/[0.1]"
    >
      Log Out
    </button>
  );
}
