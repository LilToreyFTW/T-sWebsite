import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Legal and Disclaimer",
  description:
    "Legal disclaimers for income goals, GitHub collaboration, domain ownership, business information, licensing responsibility, website scope, game server resources, content ownership, and project outcomes."
};

const disclaimers = [
  "The income numbers shown on this website are business goals and service-value targets for Torey Hancock. They are not guarantees of income, customer results, project results, business growth, sales, or revenue.",
  "Payments are processed through Stripe. Customers should review the payment amount, service description, and project agreement before paying. Torey Hancock does not store raw card details on this website.",
  "Stripe manages payment processing, balances, payout schedules, and withdrawals inside the Stripe account. Website dashboard records are for owner tracking only and do not replace Stripe's official dashboard.",
  "Refunds, deposits, and project cancellations should be handled according to a written agreement between the customer and Torey Hancock. Add a detailed refund policy before accepting live payments.",
  "Customers are responsible for providing accurate project information, legal business details, domain ownership, GitHub repository access, and correct contact information.",
  "Customers are responsible for domain purchases and domain ownership.",
  "Customers are responsible for purchasing and owning their own domain name. Torey Hancock may help connect the website to the customer's domain, but the customer remains responsible for domain billing, renewals, and registrar access.",
  "Customers are responsible for managing their own GitHub account, repository access, domain ownership, and business information. Only invite collaborators you trust. Customers may remove collaborator access at any time from their GitHub repository settings.",
  "Customers are responsible for providing accurate business information.",
  "Customers are responsible for having required licenses, LLCs, permits, or legal permission.",
  "Torey Hancock does not guarantee business success, sales, revenue, or search ranking.",
  "Website project scope depends on customer-provided details.",
  "Game server work depends on legal, allowed, and customer-owned resources.",
  "No illegal, stolen, leaked, or unauthorized content should be requested.",
  "Customers must own or have permission to use logos, images, text, and brand materials they provide.",
  "Torey Hancock is not acting as a lawyer, business licensing authority, domain registrar, or payment processor.",
  "This website does not sell domains directly unless a future domain reseller system is added."
];

export default function LegalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Legal and project disclaimers."
        description="These notes explain customer responsibilities around domains, legal business requirements, content ownership, project scope, game server resources, and website outcomes."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "Read Requirements", href: "/requirements", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="mx-auto max-w-4xl rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glow sm:p-8">
          <Scale className="h-8 w-8 text-electric" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-black text-white">Important disclaimers</h2>
          <ul className="mt-6 grid gap-3">
            {disclaimers.map((item) => (
              <li key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-silver">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      <CTASection
        title="Review the requirements before requesting."
        description="A clear project starts with accurate details, customer-owned domains, legal business information, and permission to use all provided content."
        primaryLabel="See Requirements"
        primaryHref="/requirements"
        secondaryLabel="Start Request"
        secondaryHref="/request"
      />
    </>
  );
}
