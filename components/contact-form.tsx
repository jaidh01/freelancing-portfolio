"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, Loader2, Mail, Send } from "lucide-react";
import { clsx } from "@/lib/clsx";
import {
  budgetOptions,
  hasErrors,
  projectTypeOptions,
  validateContact,
  type ContactErrors
} from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { trackEnquiryConversion } from "@/components/analytics-consent";

type Status = "idle" | "submitting" | "success" | "error";

const initialValues = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  description: "",
  website: ""
};

const fieldOrder: Array<keyof typeof initialValues> = [
  "name",
  "email",
  "company",
  "projectType",
  "budget",
  "description"
];

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const focusFormAfterReset = useRef(false);

  useEffect(() => {
    if (status === "success") {
      successHeadingRef.current?.focus();
    }
    if (status === "idle" && focusFormAfterReset.current) {
      focusFormAfterReset.current = false;
      formRef.current?.querySelector<HTMLElement>('[name="name"]')?.focus();
    }
  }, [status]);

  const update = (field: keyof typeof initialValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field as keyof ContactErrors]) return current;
      const next = { ...current };
      delete next[field as keyof ContactErrors];
      return next;
    });
  };

  const focusFirstError = (nextErrors: ContactErrors) => {
    const first = fieldOrder.find((field) => nextErrors[field as keyof ContactErrors]);
    if (!first) return;
    const element = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    element?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    const nextErrors = validateContact(values);
    if (hasErrors(nextErrors)) {
      setErrors(nextErrors);
      setStatus("error");
      requestAnimationFrame(() => focusFirstError(nextErrors));
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt: startedAt.current
        })
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: ContactErrors }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus("error");
        setFormError(
          data?.message ?? "The message could not be sent. Please email me directly."
        );
        if (data?.errors) setErrors(data.errors);
        return;
      }

      setStatus("success");
      setValues(initialValues);
      trackEnquiryConversion();
    } catch {
      setStatus("error");
      setFormError(
        "The message could not be sent. Please check your connection or email me directly."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-[18px] border border-line bg-surface p-6 md:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#3E7A4C]/10 text-[#3E7A4C]">
          <Check size={22} strokeWidth={2} aria-hidden="true" />
        </span>
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-6 text-[clamp(1.8rem,3vw,2.5rem)] font-display focus:outline-none"
        >
          Message{" "}
          <span className="font-editorial-italic text-cobalt">sent.</span>
        </h2>
        <p className="mt-4 max-w-[460px] text-[13px] leading-relaxed text-muted">
          Thank you for getting in touch. I have received your enquiry and will reply by email,
          usually within one to two working days.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${siteConfig.email}`} className="btn btn-primary">
            <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
            Email me directly
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              focusFormAfterReset.current = true;
              setStatus("idle");
              setFormError("");
              setErrors({});
              startedAt.current = Date.now();
            }}
          >
            Send another message
          </button>
        </div>
        <p className="mt-5 border-t border-line pt-4 text-[10px] text-muted">
          No newsletter. No automated follow-up sequence. Just a reply.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-[18px] border border-line bg-surface"
      aria-labelledby="contact-form-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-7">
        <h2
          id="contact-form-heading"
          className="text-[11px] font-bold uppercase tracking-[0.12em]"
        >
          Project enquiry
        </h2>
        <span className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3E7A4C]" aria-hidden="true" />
          Replies within 1–2 working days
        </span>
      </div>

      <div className="p-5 md:p-7">
        {status === "error" && formError && (
          <div
            role="alert"
            className="mb-6 flex gap-3 rounded-lg border border-[#B5402B]/25 bg-[#B5402B]/[0.05] p-4 text-[12px] leading-relaxed text-[#7E2E20]"
          >
            <AlertCircle size={16} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p>{formError}</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 inline-flex items-center gap-1 font-semibold underline decoration-[#7E2E20]/30 underline-offset-2 hover:decoration-[#7E2E20]"
              >
                {siteConfig.email}
                <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="field-label">
              <span>Name *</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              className="input"
              placeholder="Your name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              required
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-2 text-[10.5px] font-medium text-[#B5402B]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="field-label">
              <span>Email *</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              className="input"
              placeholder="you@company.com"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              required
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-2 text-[10.5px] font-medium text-[#B5402B]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-company" className="field-label">
              <span>Company</span>
              <span className="field-optional">Optional</span>
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              className="input"
              placeholder="Company or project name"
              value={values.company}
              onChange={(event) => update("company", event.target.value)}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "contact-company-error" : undefined}
            />
            {errors.company && (
              <p
                id="contact-company-error"
                className="mt-2 text-[10.5px] font-medium text-[#B5402B]"
              >
                {errors.company}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-project-type" className="field-label">
              <span>Project type *</span>
            </label>
            <select
              id="contact-project-type"
              name="projectType"
              className="input pr-10"
              value={values.projectType}
              onChange={(event) => update("projectType", event.target.value)}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? "contact-project-type-error" : undefined}
              required
            >
              <option value="" disabled>
                Select a project type
              </option>
              {projectTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.projectType && (
              <p
                id="contact-project-type-error"
                className="mt-2 text-[10.5px] font-medium text-[#B5402B]"
              >
                {errors.projectType}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-budget" className="field-label">
              <span>Budget</span>
              <span className="field-optional">Optional</span>
            </label>
            <select
              id="contact-budget"
              name="budget"
              className="input pr-10"
              value={values.budget}
              onChange={(event) => update("budget", event.target.value)}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "contact-budget-error" : undefined}
            >
              <option value="">Select a range (optional)</option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.budget && (
              <p id="contact-budget-error" className="mt-2 text-[10.5px] font-medium text-[#B5402B]">
                {errors.budget}
              </p>
            )}
            <p className="mt-2 text-[10px] leading-relaxed text-muted">
              A rough range is enough. It helps keep the first conversation practical.
            </p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-description" className="field-label">
              <span>What are you building? *</span>
              <span className="field-optional">{values.description.length} / 5000</span>
            </label>
            <textarea
              id="contact-description"
              name="description"
              className="input min-h-[140px] resize-y"
              placeholder="What are you trying to build, who is it for, and what is getting in the way? A little context is more useful than a perfect brief."
              value={values.description}
              onChange={(event) => update("description", event.target.value)}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "contact-description-error" : undefined}
              rows={5}
              maxLength={5000}
              required
            />
            {errors.description && (
              <p
                id="contact-description-error"
                className="mt-2 text-[10.5px] font-medium text-[#B5402B]"
              >
                {errors.description}
              </p>
            )}
          </div>
        </div>

        <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[310px] text-[10px] leading-relaxed text-muted">
            Your details are used to respond to this enquiry. No newsletter and no third-party
            marketing list.
          </p>
          <button
            type="submit"
            className={clsx("btn btn-primary shrink-0", status === "submitting" && "opacity-80")}
            disabled={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Send enquiry
                <Send size={14} strokeWidth={1.8} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
