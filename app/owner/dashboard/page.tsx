import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { InfoNotice } from "@/components/InfoNotice";
import { OwnerLogoutButton } from "@/components/OwnerLogoutButton";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { formatCurrency } from "@/lib/payment-utils";
import { getOwnerDashboardStats } from "@/lib/payment-store";
import { isOwnerAuthenticated } from "@/lib/owner-auth";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  description: "Owner-only dashboard for private payment and project tracking."
};

export default async function OwnerDashboardPage() {
  if (!(await isOwnerAuthenticated())) {
    redirect("/owner/login");
  }

  const stats = await getOwnerDashboardStats();

  return (
    <>
      <PageHeader
        eyebrow="Owner dashboard"
        title="Private Payment & Project Dashboard"
        description="Only Torey Hancock should access this owner area. Payment records, project details, and Stripe notes are private."
      />
      <SectionWrapper>
        <div className="mb-6 flex justify-end">
          <OwnerLogoutButton />
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total paid orders" value={String(stats.totalPaidOrders)} />
          <StatCard label="Completed payment value" value={formatCurrency(stats.totalCompletedPaymentValueCents)} />
          <StatCard label="Pending projects" value={String(stats.pendingProjects)} />
          <StatCard label="Paid projects" value={String(stats.paidProjects)} />
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <InfoNotice title="Stripe Payouts" variant="info">
            <p>
              Funds from completed Stripe payments are managed inside Torey Hancock&apos;s Stripe account.
              Withdrawals and payout schedules should be handled from the Stripe Dashboard.
            </p>
            <Link
              href="https://dashboard.stripe.com/"
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white transition hover:border-electric/50 hover:bg-white/[0.1]"
            >
              Open Stripe Dashboard
            </Link>
          </InfoNotice>
          <InfoNotice title="No fake records" variant="warning">
            <p>
              No payment records are stored yet. Connect a database and enable the Stripe webhook to save completed
              payments.
            </p>
          </InfoNotice>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/owner/payments">View Payments</ButtonLink>
          <ButtonLink href="/owner/projects" variant="secondary">View Projects</ButtonLink>
          <ButtonLink href="/pay" variant="secondary">Payment Page</ButtonLink>
          <ButtonLink href="/owner/settings" variant="secondary">Settings</ButtonLink>
        </div>
      </SectionWrapper>
    </>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-3 text-3xl font-black text-white">{value}</p>
    </article>
  );
}
