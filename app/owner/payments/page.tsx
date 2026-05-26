import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { InfoNotice } from "@/components/InfoNotice";
import { OwnerLogoutButton } from "@/components/OwnerLogoutButton";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { listPayments } from "@/lib/payment-store";
import { formatCurrency } from "@/lib/payment-utils";
import { isOwnerAuthenticated } from "@/lib/owner-auth";

export const metadata: Metadata = {
  title: "Owner Payments",
  description: "Owner-only payment records."
};

export default async function OwnerPaymentsPage() {
  if (!(await isOwnerAuthenticated())) {
    redirect("/owner/login");
  }

  const payments = await listPayments();

  return (
    <>
      <PageHeader
        eyebrow="Owner payments"
        title="Private Payment Records"
        description="Completed payment records are private and should only be viewed by Torey Hancock."
      />
      <SectionWrapper>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink href="/owner/dashboard" variant="secondary">Dashboard</ButtonLink>
          <OwnerLogoutButton />
        </div>
        {payments.length ? (
          <div className="overflow-x-auto rounded-lg border border-white/10 bg-panel/80 shadow-glow">
            <table className="min-w-full divide-y divide-white/10 text-sm">
              <thead className="bg-white/[0.04] text-left text-xs uppercase tracking-[0.16em] text-muted">
                <tr>
                  {["Date", "Customer", "Email", "Service", "Project", "Amount", "Currency", "Stripe Session ID", "Payment Status", "Fulfillment Status"].map((heading) => (
                    <th key={heading} className="px-4 py-3">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="px-4 py-3 text-muted">{payment.createdAt}</td>
                    <td className="px-4 py-3 text-silver">{payment.customerName}</td>
                    <td className="px-4 py-3 text-silver">{payment.customerEmail}</td>
                    <td className="px-4 py-3 text-silver">{payment.serviceName}</td>
                    <td className="px-4 py-3 text-silver">{payment.projectName}</td>
                    <td className="px-4 py-3 text-silver">{formatCurrency(payment.amountCents, payment.currency)}</td>
                    <td className="px-4 py-3 text-silver">{payment.currency}</td>
                    <td className="px-4 py-3 text-silver">{payment.stripeSessionId}</td>
                    <td className="px-4 py-3 text-silver">{payment.status}</td>
                    <td className="px-4 py-3 text-silver">{payment.fulfillmentStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <InfoNotice title="No payment records yet" variant="warning">
            <p>
              No payment records are stored yet. Connect a database and enable the Stripe webhook to save completed
              payments.
            </p>
          </InfoNotice>
        )}
      </SectionWrapper>
    </>
  );
}
