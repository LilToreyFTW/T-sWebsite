import type { Metadata } from "next";
import Link from "next/link";
import { Github, KeyRound } from "lucide-react";
import { ChecklistCard } from "@/components/ChecklistCard";
import { CopyUsernameButton } from "@/components/CopyUsernameButton";
import { CTASection } from "@/components/CTASection";
import { GitHubStepCard } from "@/components/GitHubStepCard";
import { InfoNotice } from "@/components/InfoNotice";
import { PageHeader } from "@/components/PageHeader";
import { SectionWrapper } from "@/components/SectionWrapper";
import { githubChecklistItems, githubProjectDetails, githubSetupSteps } from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "GitHub Setup Guide for Website Customers",
  description:
    "Follow these steps so Torey Hancock can build your website and push the finished files into your GitHub project."
};

export default function GitHubSetupPage() {
  return (
    <>
      <PageHeader
        eyebrow="GitHub setup"
        title="GitHub Setup Guide for Website Customers"
        description="Follow these steps so Torey Hancock can build your website and push the finished files into your GitHub project."
        actions={[
          { label: "Request a Website", href: "/request" },
          { label: "Pricing & Goals", href: "/pricing-goals", variant: "secondary" }
        ]}
      />

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Github className="h-8 w-8 text-electric" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-electric">Simple explanation</p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">What GitHub does for your website project.</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              GitHub is where your website files can be stored. It lets Torey build your website and push the
              completed files into your project.
            </p>
            <p className="mt-4 text-base leading-8 text-muted">
              You do not need to understand coding to set this up. The goal is simply to create a project folder,
              invite Torey, and give him a safe place to upload the finished website files.
            </p>
          </div>

          <div className="rounded-lg border border-electric/25 bg-electric/10 p-6 shadow-glow sm:p-8">
            <KeyRound className="h-8 w-8 text-electric" aria-hidden="true" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-electric">Collaborator Username</p>
            <p className="mt-3 break-all text-4xl font-black text-white">{siteConfig.githubUsername}</p>
            <p className="mt-4 text-sm leading-7 text-silver">
              Invite this GitHub account as a collaborator so Torey can accept the request and push website files to
              your repository.
            </p>
            <div className="mt-6">
              <CopyUsernameButton username={siteConfig.githubUsername} />
            </div>
            <Link
              href={`https://github.com/${siteConfig.githubUsername}`}
              className="mt-4 inline-flex text-sm font-bold text-electric transition hover:text-white"
            >
              View GitHub profile
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-volt">Customer setup steps</p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">Set up your repository before Torey starts.</h2>
          <p className="mt-4 text-base leading-8 text-muted">
            These steps are written for customers who are new to GitHub. Take them one at a time and send Torey the
            repository link when the invite is ready.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {githubSetupSteps.map((step) => (
            <GitHubStepCard key={step.step} {...step} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <ChecklistCard
          title="GitHub Setup Checklist"
          description="Before sending the invite, make sure these basics are handled."
          items={githubChecklistItems}
        />
      </SectionWrapper>

      <SectionWrapper className="bg-ink-soft/70">
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <ChecklistCard
            title="Customer Project Details"
            description="Send Torey the project information he needs to plan the website and repository handoff."
            items={githubProjectDetails}
          />
          <div className="grid gap-5">
            <InfoNotice title="Collaborator access reminder" variant="warning">
              <p>
                Only invite collaborators you trust. Customers manage their own GitHub account and can remove
                collaborator access later from repository settings.
              </p>
            </InfoNotice>
            <InfoNotice title="Domain still belongs to the customer" variant="info">
              <p>
                GitHub stores website files. It does not replace domain ownership. Customers still purchase and own
                their own domain, then the website can be deployed to Vercel and connected to that domain.
              </p>
            </InfoNotice>
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Repository ready for Torey?"
        description="Open the request form and include your GitHub username, repository link, collaborator invite status, domain status, pages, colors, and project details."
        primaryLabel="Open Request Form"
        secondaryLabel="View Pricing & Goals"
        secondaryHref="/pricing-goals"
      />
    </>
  );
}
