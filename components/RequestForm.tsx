"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import {
  budgetRanges,
  domainProviders,
  domainStatuses,
  githubAccountStatuses,
  githubCollaboratorStatuses,
  paymentStatuses,
  preferredPaymentTypes,
  projectTypes,
  repositoryFileStatuses
} from "@/lib/site-data";
import { siteConfig } from "@/lib/site-config";

type RequestFormData = {
  fullName: string;
  email: string;
  discord: string;
  phone: string;
  projectName: string;
  projectType: string;
  domainStatus: string;
  domainName: string;
  domainProvider: string;
  githubAccountStatus: string;
  githubUsername: string;
  githubRepositoryLink: string;
  githubCollaboratorStatus: string;
  githubReadmeStatus: string;
  githubGitignoreStatus: string;
  budgetRange: string;
  preferredPaymentType: string;
  customerPaymentStatus: string;
  description: string;
  desiredPages: string;
  backgroundColor: string;
  borderColor: string;
  cardColor: string;
  buttonColor: string;
  accentColor: string;
  textColor: string;
  logoLink: string;
  socialLinks: string;
  businessLegalConfirm: boolean;
  pcBuilderConfirm: boolean;
  domainAgreement: boolean;
  accurateInfoAgreement: boolean;
};

const initialFormData: RequestFormData = {
  fullName: "",
  email: "",
  discord: "",
  phone: "",
  projectName: "",
  projectType: "",
  domainStatus: "",
  domainName: "",
  domainProvider: "",
  githubAccountStatus: "",
  githubUsername: "",
  githubRepositoryLink: "",
  githubCollaboratorStatus: "",
  githubReadmeStatus: "",
  githubGitignoreStatus: "",
  budgetRange: "",
  preferredPaymentType: "",
  customerPaymentStatus: "",
  description: "",
  desiredPages: "",
  backgroundColor: "",
  borderColor: "",
  cardColor: "",
  buttonColor: "",
  accentColor: "",
  textColor: "",
  logoLink: "",
  socialLinks: "",
  businessLegalConfirm: false,
  pcBuilderConfirm: false,
  domainAgreement: false,
  accurateInfoAgreement: false
};

type Errors = Partial<Record<keyof RequestFormData, string>>;

export function RequestForm() {
  const [formData, setFormData] = useState<RequestFormData>(initialFormData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const requiresBusinessConfirm = useMemo(
    () =>
      [
        "Business Website",
        "PC Builder Website",
        "Restaurant Website",
        "Hardware Store Website",
        "Online Store Style Website"
      ].includes(formData.projectType),
    [formData.projectType]
  );

  const requiresPcConfirm = formData.projectType === "PC Builder Website";

  function updateField<K extends keyof RequestFormData>(field: K, value: RequestFormData[K]) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const nextErrors: Errors = {};
    const requiredFields: Array<keyof RequestFormData> = [
      "fullName",
      "email",
      "projectName",
      "projectType",
      "domainStatus",
      "description",
      "desiredPages",
      "backgroundColor",
      "borderColor",
      "cardColor",
      "buttonColor",
      "accentColor",
      "textColor"
    ];

    requiredFields.forEach((field) => {
      const value = formData[field];
      if (typeof value === "string" && !value.trim()) {
        nextErrors[field] = "This field is required.";
      }
    });

    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!formData.domainAgreement) {
      nextErrors.domainAgreement = "You must confirm that you own or will purchase your domain.";
    }

    if (!formData.accurateInfoAgreement) {
      nextErrors.accurateInfoAgreement = "You must confirm that the information provided is accurate.";
    }

    if (requiresBusinessConfirm && !formData.businessLegalConfirm) {
      nextErrors.businessLegalConfirm = "Business website requests must confirm legal/business responsibility.";
    }

    if (requiresPcConfirm && !formData.pcBuilderConfirm) {
      nextErrors.pcBuilderConfirm = "PC builder website requests must confirm experience and legal authority.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validate()) {
      setSubmitted(false);
      return;
    }

    // Future backend integration can be added here with fetch("/api/request", { method: "POST", body: JSON.stringify(formData) }).
    console.log("Website request prepared:", formData);
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-white/10 bg-panel/82 p-5 shadow-glow sm:p-8">
      {submitted ? (
        <div className="mb-6 rounded-lg border border-volt/25 bg-volt/10 p-4 text-sm leading-7 text-silver" role="status">
          <div className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-volt" aria-hidden="true" />
            <p>Your request has been prepared. Torey Hancock will review the details and contact you about the next steps.</p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <TextField
          id="fullName"
          label="Full Name"
          value={formData.fullName}
          onChange={(value) => updateField("fullName", value)}
          error={errors.fullName}
          required
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={(value) => updateField("email", value)}
          error={errors.email}
          required
        />
        <TextField
          id="discord"
          label="Discord username optional"
          value={formData.discord}
          onChange={(value) => updateField("discord", value)}
          error={errors.discord}
        />
        <TextField
          id="phone"
          label="Phone optional"
          value={formData.phone}
          onChange={(value) => updateField("phone", value)}
          error={errors.phone}
        />
        <TextField
          id="projectName"
          label="Business/brand/server name"
          value={formData.projectName}
          onChange={(value) => updateField("projectName", value)}
          error={errors.projectName}
          required
        />
        <SelectField
          id="projectType"
          label="Type of website requested"
          value={formData.projectType}
          onChange={(value) => updateField("projectType", value)}
          error={errors.projectType}
          options={projectTypes}
          required
        />
        <SelectField
          id="domainStatus"
          label="Do you already own a domain?"
          value={formData.domainStatus}
          onChange={(value) => updateField("domainStatus", value)}
          error={errors.domainStatus}
          options={domainStatuses}
          required
        />
        <TextField
          id="domainName"
          label="Domain name if already purchased"
          value={formData.domainName}
          onChange={(value) => updateField("domainName", value)}
          error={errors.domainName}
        />
        <SelectField
          id="domainProvider"
          label="Where was the domain purchased?"
          value={formData.domainProvider}
          onChange={(value) => updateField("domainProvider", value)}
          error={errors.domainProvider}
          options={domainProviders}
        />
        <TextField
          id="logoLink"
          label="Logo link or upload placeholder"
          value={formData.logoLink}
          onChange={(value) => updateField("logoLink", value)}
          error={errors.logoLink}
        />
      </div>

      <fieldset className="mt-8 rounded-lg border border-electric/25 bg-electric/10 p-5 sm:p-6">
        <legend className="px-2 text-base font-black text-white">GitHub project setup</legend>
        <p className="mt-2 text-sm leading-7 text-silver">
          To let Torey push your website files into your project, create a GitHub repository with a README and
          .gitignore file, then invite {siteConfig.githubUsername} as a collaborator.
        </p>
        <div className="mt-5">
          <ButtonLink href="/github-setup" variant="secondary">
            View GitHub Setup Guide
          </ButtonLink>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <SelectField
            id="githubAccountStatus"
            label="Do you have a GitHub account?"
            value={formData.githubAccountStatus}
            onChange={(value) => updateField("githubAccountStatus", value)}
            error={errors.githubAccountStatus}
            options={githubAccountStatuses}
          />
          <TextField
            id="githubUsername"
            label="GitHub username"
            value={formData.githubUsername}
            onChange={(value) => updateField("githubUsername", value)}
            error={errors.githubUsername}
          />
          <TextField
            id="githubRepositoryLink"
            label="GitHub repository link"
            type="url"
            value={formData.githubRepositoryLink}
            onChange={(value) => updateField("githubRepositoryLink", value)}
            error={errors.githubRepositoryLink}
          />
          <SelectField
            id="githubCollaboratorStatus"
            label={`Have you invited ${siteConfig.githubUsername} as collaborator?`}
            value={formData.githubCollaboratorStatus}
            onChange={(value) => updateField("githubCollaboratorStatus", value)}
            error={errors.githubCollaboratorStatus}
            options={githubCollaboratorStatuses}
          />
          <SelectField
            id="githubReadmeStatus"
            label="Do you already have a README file in the repository?"
            value={formData.githubReadmeStatus}
            onChange={(value) => updateField("githubReadmeStatus", value)}
            error={errors.githubReadmeStatus}
            options={repositoryFileStatuses}
          />
          <SelectField
            id="githubGitignoreStatus"
            label="Do you already have a .gitignore file?"
            value={formData.githubGitignoreStatus}
            onChange={(value) => updateField("githubGitignoreStatus", value)}
            error={errors.githubGitignoreStatus}
            options={repositoryFileStatuses}
          />
        </div>
      </fieldset>

      <fieldset className="mt-8 rounded-lg border border-volt/25 bg-volt/10 p-5 sm:p-6">
        <legend className="px-2 text-base font-black text-white">Payment planning</legend>
        <p className="mt-2 text-sm leading-7 text-silver">
          Do not send passwords or private payment information through this form. Payments are handled through
          Stripe.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/pay" variant="secondary">Pay for Services</ButtonLink>
          <ButtonLink href="/pricing-goals" variant="secondary">View Pricing & Goals</ButtonLink>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <SelectField
            id="budgetRange"
            label="Budget range"
            value={formData.budgetRange}
            onChange={(value) => updateField("budgetRange", value)}
            error={errors.budgetRange}
            options={budgetRanges}
          />
          <SelectField
            id="preferredPaymentType"
            label="Preferred payment type"
            value={formData.preferredPaymentType}
            onChange={(value) => updateField("preferredPaymentType", value)}
            error={errors.preferredPaymentType}
            options={preferredPaymentTypes}
          />
          <SelectField
            id="customerPaymentStatus"
            label="Has customer paid yet?"
            value={formData.customerPaymentStatus}
            onChange={(value) => updateField("customerPaymentStatus", value)}
            error={errors.customerPaymentStatus}
            options={paymentStatuses}
          />
        </div>
      </fieldset>

      <div className="mt-5 grid gap-5">
        <TextareaField
          id="description"
          label="Brief description of what the website should be about"
          value={formData.description}
          onChange={(value) => updateField("description", value)}
          error={errors.description}
          required
        />
        <TextareaField
          id="desiredPages"
          label="Desired tabs/pages"
          value={formData.desiredPages}
          onChange={(value) => updateField("desiredPages", value)}
          error={errors.desiredPages}
          required
        />
      </div>

      <fieldset className="mt-8">
        <legend className="text-base font-black text-white">Color preferences</legend>
        <p className="mt-2 text-sm leading-6 text-muted">
          Use exact colors, hex codes, or plain descriptions like black background with electric blue buttons.
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <TextField
            id="backgroundColor"
            label="Background color"
            value={formData.backgroundColor}
            onChange={(value) => updateField("backgroundColor", value)}
            error={errors.backgroundColor}
            required
          />
          <TextField
            id="borderColor"
            label="Border color"
            value={formData.borderColor}
            onChange={(value) => updateField("borderColor", value)}
            error={errors.borderColor}
            required
          />
          <TextField
            id="cardColor"
            label="Column/card color"
            value={formData.cardColor}
            onChange={(value) => updateField("cardColor", value)}
            error={errors.cardColor}
            required
          />
          <TextField
            id="buttonColor"
            label="Button color"
            value={formData.buttonColor}
            onChange={(value) => updateField("buttonColor", value)}
            error={errors.buttonColor}
            required
          />
          <TextField
            id="accentColor"
            label="Accent color"
            value={formData.accentColor}
            onChange={(value) => updateField("accentColor", value)}
            error={errors.accentColor}
            required
          />
          <TextField
            id="textColor"
            label="Text color"
            value={formData.textColor}
            onChange={(value) => updateField("textColor", value)}
            error={errors.textColor}
            required
          />
        </div>
      </fieldset>

      <div className="mt-5">
        <TextareaField
          id="socialLinks"
          label="Social links"
          value={formData.socialLinks}
          onChange={(value) => updateField("socialLinks", value)}
          error={errors.socialLinks}
        />
      </div>

      <div className="mt-8 grid gap-4">
        <CheckboxField
          id="businessLegalConfirm"
          label="For business sites, I confirm I own or am pursuing the required license, LLC, permit, or legal permission for my business type."
          checked={formData.businessLegalConfirm}
          onChange={(value) => updateField("businessLegalConfirm", value)}
          error={errors.businessLegalConfirm}
        />
        <CheckboxField
          id="pcBuilderConfirm"
          label="For PC sales/build sites, I confirm I know how to build computers and have legal permission to sell computers, parts, or services."
          checked={formData.pcBuilderConfirm}
          onChange={(value) => updateField("pcBuilderConfirm", value)}
          error={errors.pcBuilderConfirm}
        />
        <CheckboxField
          id="domainAgreement"
          label="I understand that I am responsible for purchasing and owning my domain name."
          checked={formData.domainAgreement}
          onChange={(value) => updateField("domainAgreement", value)}
          error={errors.domainAgreement}
          required
        />
        <CheckboxField
          id="accurateInfoAgreement"
          label="I understand that I must provide accurate business details and any required legal/business information for my website request."
          checked={formData.accurateInfoAgreement}
          onChange={(value) => updateField("accurateInfoAgreement", value)}
          error={errors.accurateInfoAgreement}
          required
        />
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric via-silver to-volt px-6 py-3 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 sm:w-fit"
      >
        Submit Website Request
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
};

function TextField({ id, label, value, onChange, error, required, type = "text" }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-volt">*</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input-field mt-2"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? <p id={`${id}-error`} className="mt-2 text-sm text-amber">{error}</p> : null}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  error,
  required,
  options
}: FieldProps & { options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-volt">*</span> : null}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input-field mt-2"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <p id={`${id}-error`} className="mt-2 text-sm text-amber">{error}</p> : null}
    </div>
  );
}

function TextareaField({ id, label, value, onChange, error, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required ? <span className="text-volt">*</span> : null}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={5}
        className="input-field mt-2 resize-y"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? <p id={`${id}-error`} className="mt-2 text-sm text-amber">{error}</p> : null}
    </div>
  );
}

type CheckboxFieldProps = {
  id: string;
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  required?: boolean;
};

function CheckboxField({ id, label, checked, onChange, error, required }: CheckboxFieldProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <label htmlFor={id} className="flex gap-3 text-sm leading-6 text-silver">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-1 h-4 w-4 rounded border-white/20 bg-ink-soft accent-electric"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>
          {label} {required ? <span className="text-volt">*</span> : null}
        </span>
      </label>
      {error ? <p id={`${id}-error`} className="mt-2 pl-7 text-sm text-amber">{error}</p> : null}
    </div>
  );
}
