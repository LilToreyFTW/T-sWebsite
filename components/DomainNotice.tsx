import { Globe2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";

export function DomainNotice() {
  return (
    <div className="overflow-hidden rounded-lg border border-electric/25 bg-gradient-to-br from-electric/12 via-panel to-volt/10 p-6 shadow-glow sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-4">
          <div className="h-fit rounded-lg border border-electric/30 bg-electric/10 p-3 text-electric">
            <Globe2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-electric">Domain notice</p>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Bring your own domain. Torey can help connect it.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-silver sm:text-base">
              Customers must purchase and own their own domain name. Torey Hancock can help connect the domain to
              the website, but the domain must be purchased by the customer through GoDaddy or another trusted
              domain provider.
            </p>
          </div>
        </div>
        <ButtonLink href="/domain-setup" variant="secondary" className="w-full sm:w-fit">
          Learn About Domains
        </ButtonLink>
      </div>
    </div>
  );
}
