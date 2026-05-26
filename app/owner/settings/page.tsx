import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ChecklistCard } from "@/components/ChecklistCard";
import { InfoNotice } from "@/components/InfoNotice";
import { OwnerLogoutButton } from "@/components/OwnerLogoutButton";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { getOwnerLoginSecurityNote, isOwnerAuthenticated } from "@/lib/owner-auth";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Owner Settings",
  description: "Owner-only Stripe and payment setup guidance."
};

const stripeChecklist = [
  "Create Stripe account",
  "Add STRIPE_SECRET_KEY",
  "Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "Add STRIPE_WEBHOOK_SECRET",
  "Set NEXT_PUBLIC_SITE_URL",
  "Configure webhook endpoint in Stripe Dashboard",
  "Test Checkout",
  "Test webhook",
  "Deploy to Vercel",
  "Add production env vars in Vercel"
];

const envVars = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "OWNER_EMAIL",
  "OWNER_ADMIN_PASSWORD",
  "ADMIN_SESSION_SECRET",
  "DATABASE_URL"
];

export default async function OwnerSettingsPage() {
  if (!(await isOwnerAuthenticated())) {
    redirect("/owner/login");
  }

  return (
    <>
      <PageHeader
        eyebrow="Owner settings"
        title="Payment Setup Guidance"
        description="Review the configuration needed for Stripe Checkout, webhooks, owner authentication, and future database storage."
      />
      <SectionWrapper>
        <div className="mb-6 flex justify-end">
          <OwnerLogoutButton />
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <ChecklistCard title="Stripe setup checklist" items={stripeChecklist} />
          <ChecklistCard title="Environment variables needed" items={envVars} />
          <InfoNotice title="Payment package config" variant="info">
            <p>
              Edit service packages, deposit amount, hourly range, and monthly maintenance options inside
              <code className="mx-1 rounded bg-ink-soft px-2 py-1">lib/site-config.ts</code>.
            </p>
          </InfoNotice>
          <InfoNotice title="Current editable values" variant="success">
            <p>GitHub username: {siteConfig.githubUsername}</p>
            <p>Hourly range: {siteConfig.hourlyRange}</p>
            <p>Deposit amount: ${siteConfig.paymentConfig.depositAmountCents / 100}</p>
          </InfoNotice>
          <InfoNotice title="Security notes" variant="warning" className="lg:col-span-2">
            <p>{getOwnerLoginSecurityNote()}</p>
          </InfoNotice>
          <InfoNotice title="Domain setup reminder" variant="info" className="lg:col-span-2">
            <p>
              Customers are responsible for buying and renewing their own domain. Torey can help connect the domain
              after the website is deployed and DNS details are available.
            </p>
          </InfoNotice>
        </div>
      </SectionWrapper>
    </>
  );
}
