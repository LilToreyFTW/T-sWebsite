import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OwnerLoginForm } from "@/components/OwnerLoginForm";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { isOwnerAuthenticated } from "@/lib/owner-auth";

export const metadata: Metadata = {
  title: "Owner Login",
  description: "Owner-only login for Torey Hancock."
};

export default async function OwnerLoginPage() {
  if (await isOwnerAuthenticated()) {
    redirect("/owner/dashboard");
  }

  return (
    <>
      <PageHeader
        eyebrow="Owner access"
        title="Owner Login"
        description="This protected area is only for Torey Hancock to review private payment and project information."
      />
      <SectionWrapper>
        <OwnerLoginForm />
      </SectionWrapper>
    </>
  );
}
