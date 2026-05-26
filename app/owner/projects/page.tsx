import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { InfoNotice } from "@/components/InfoNotice";
import { OwnerLogoutButton } from "@/components/OwnerLogoutButton";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { isOwnerAuthenticated } from "@/lib/owner-auth";
import { listProjects } from "@/lib/payment-store";

export const metadata: Metadata = {
  title: "Owner Projects",
  description: "Owner-only project payment and status tracking."
};

export default async function OwnerProjectsPage() {
  if (!(await isOwnerAuthenticated())) {
    redirect("/owner/login");
  }

  const projects = await listProjects();

  return (
    <>
      <PageHeader
        eyebrow="Owner projects"
        title="Private Project Tracking"
        description="Track project requests, GitHub handoff status, payment state, and project progress after a database is connected."
      />
      <SectionWrapper>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink href="/owner/dashboard" variant="secondary">Dashboard</ButtonLink>
          <OwnerLogoutButton />
        </div>
        {projects.length ? (
          <div className="overflow-x-auto rounded-lg border border-white/10 bg-panel/80 shadow-glow">
            <table className="min-w-full divide-y divide-white/10 text-sm">
              <thead className="bg-white/[0.04] text-left text-xs uppercase tracking-[0.16em] text-muted">
                <tr>
                  {["Project", "Customer", "Email", "Service Type", "Domain", "GitHub Repo", "Payment Status", "Project Status", "Notes"].map((heading) => (
                    <th key={heading} className="px-4 py-3">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td className="px-4 py-3 text-silver">{project.projectName}</td>
                    <td className="px-4 py-3 text-silver">{project.customerName}</td>
                    <td className="px-4 py-3 text-silver">{project.customerEmail}</td>
                    <td className="px-4 py-3 text-silver">{project.projectType}</td>
                    <td className="px-4 py-3 text-silver">{project.domainName || "Not provided"}</td>
                    <td className="px-4 py-3 text-silver">{project.githubRepoUrl || "Not provided"}</td>
                    <td className="px-4 py-3 text-silver">{project.paymentStatus}</td>
                    <td className="px-4 py-3 text-silver">{project.projectStatus}</td>
                    <td className="px-4 py-3 text-silver">{project.notes || ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <InfoNotice title="No project records yet" variant="warning">
            <p>
              No project records are stored yet. Connect request storage or a database to track customer project
              details from the request form.
            </p>
          </InfoNotice>
        )}
      </SectionWrapper>
    </>
  );
}
