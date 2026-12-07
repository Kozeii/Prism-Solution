"use client";

import { Mail, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

type InquiryValues = {
  fullName: string;
  email: string;
  companyName: string;
  service: string;
  budget: string;
  projectDetails: string;
};

type InquiryField = keyof InquiryValues;
type InquiryErrors = Partial<Record<InquiryField, string>>;
type SubmissionFeedback = {
  type: "success" | "error";
  message: string;
};

const businessEmail = "prismsolutions0@gmail.com";
const businessEmailLink = `mailto:${businessEmail}`;
const initialValues: InquiryValues = {
  fullName: "",
  email: "",
  companyName: "",
  service: "",
  budget: "",
  projectDetails: "",
};

const serviceOptions = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Business Automation",
  "UI/UX Design",
  "Other",
];

const budgetOptions = [
  "Not decided yet",
  "Below ₱10,000",
  "₱10,000–₱30,000",
  "₱30,000–₱50,000",
  "₱50,000–₱100,000",
  "Above ₱100,000",
];

const fieldIds: Record<InquiryField, string> = {
  fullName: "contact-full-name",
  email: "contact-email",
  companyName: "contact-company",
  service: "contact-service",
  budget: "contact-budget",
  projectDetails: "contact-project-details",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="mt-2 text-sm text-red-300">
      {message}
    </p>
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export default function Contact() {
  const [values, setValues] = useState<InquiryValues>(initialValues);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [websiteConfirm, setWebsiteConfirm] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const submissionInProgress = useRef(false);

  const updateField = (field: InquiryField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const form = event.currentTarget;
    const emailControl = form.elements.namedItem("email");
    const nextErrors: InquiryErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Enter your full name.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (
      !(emailControl instanceof HTMLInputElement) ||
      !emailControl.validity.valid
    ) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.service) {
      nextErrors.service = "Select a service.";
    }

    if (!values.projectDetails.trim()) {
      nextErrors.projectDetails = "Add a few details about your project.";
    }

    setErrors(nextErrors);

    const fieldOrder: InquiryField[] = [
      "fullName",
      "email",
      "service",
      "projectDetails",
    ];
    const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);

    if (firstInvalidField) {
      document.getElementById(fieldIds[firstInvalidField])?.focus();
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, websiteConfirm }),
      });
      const responseBody: unknown = await response.json().catch(() => null);

      if (
        !response.ok ||
        !isRecord(responseBody) ||
        responseBody.success !== true
      ) {
        const message =
          isRecord(responseBody) && typeof responseBody.error === "string"
            ? responseBody.error
            : "We couldn't send your inquiry right now. Please try again or email us directly.";
        setFeedback({ type: "error", message });
        return;
      }

      setValues(initialValues);
      setWebsiteConfirm("");
      setErrors({});
      setFeedback({
        type: "success",
        message: "Inquiry sent successfully. Thank you!",
      });
    } catch {
      setFeedback({
        type: "error",
        message:
          "We couldn't send your inquiry right now. Please try again or email us directly.",
      });
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    "mt-2 min-h-12 w-full rounded-lg border border-warm-white/15 bg-charcoal/70 px-4 py-3 text-sm text-warm-white placeholder:text-warm-white/45 focus:border-amber-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold/70";
  const hasError = (field: InquiryField) => Boolean(errors[field]);
  const describedBy = (field: InquiryField) =>
    errors[field] ? `${fieldIds[field]}-error` : undefined;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-charcoal py-20 text-warm-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-12">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-gold sm:text-sm">
            GET IN TOUCH
          </p>
          <h2
            id="contact-heading"
            className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-warm-white sm:text-5xl"
          >
            Let&apos;s Build Something Meaningful Together.
          </h2>
          <p className="mt-6 text-base leading-7 text-warm-white/75 sm:text-lg sm:leading-8">
            Have an idea, a business challenge, or a project in mind? Let&apos;s
            explore how the right digital solution can help move your business
            forward.
          </p>

          <div className="mt-9 rounded-2xl border border-warm-white/10 bg-warm-white/5 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burnt-orange/20 text-amber-gold">
                <Mail aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-lg font-semibold text-warm-white">
                  Email Us
                </p>
                <p className="mt-1 text-sm text-warm-white/65">
                  Project Inquiries
                </p>
                <a
                  href={businessEmailLink}
                  className="mt-3 inline-block break-all text-sm font-medium text-amber-gold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold sm:text-base"
                >
                  {businessEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-warm-white/10 bg-charcoal p-5 shadow-2xl shadow-black/15 sm:p-7 lg:p-8">
          <div className="mb-7">
            <h3 className="font-heading text-2xl font-semibold text-warm-white">
              Project Inquiry
            </h3>
            <p className="mt-2 text-sm leading-6 text-warm-white/65">
              Share a few details about your project so our team can follow up.
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
            className="space-y-5"
          >
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-website-confirm">
                Leave this field empty
              </label>
              <input
                id="contact-website-confirm"
                name="websiteConfirm"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteConfirm}
                onChange={(event) =>
                  setWebsiteConfirm(event.currentTarget.value)
                }
                disabled={isSubmitting}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={fieldIds.fullName}
                  className="text-sm font-medium text-warm-white"
                >
                  Full Name <span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </label>
                <input
                  id={fieldIds.fullName}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={isSubmitting}
                  value={values.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.currentTarget.value)
                  }
                  aria-invalid={hasError("fullName")}
                  aria-describedby={describedBy("fullName")}
                  placeholder="Your full name"
                  className={inputClasses}
                />
                <FieldError
                  id={`${fieldIds.fullName}-error`}
                  message={errors.fullName}
                />
              </div>

              <div>
                <label
                  htmlFor={fieldIds.email}
                  className="text-sm font-medium text-warm-white"
                >
                  Email Address <span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </label>
                <input
                  id={fieldIds.email}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={isSubmitting}
                  value={values.email}
                  onChange={(event) =>
                    updateField("email", event.currentTarget.value)
                  }
                  aria-invalid={hasError("email")}
                  aria-describedby={describedBy("email")}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
                <FieldError
                  id={`${fieldIds.email}-error`}
                  message={errors.email}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={fieldIds.companyName}
                  className="text-sm font-medium text-warm-white"
                >
                  Company / Business Name{" "}
                  <span className="text-warm-white/55">(optional)</span>
                </label>
                <input
                  id={fieldIds.companyName}
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  disabled={isSubmitting}
                  value={values.companyName}
                  onChange={(event) =>
                    updateField("companyName", event.currentTarget.value)
                  }
                  placeholder="Your business name"
                  className={inputClasses}
                />
              </div>

              <div>
                <label
                  htmlFor={fieldIds.service}
                  className="text-sm font-medium text-warm-white"
                >
                  Service Interested In <span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </label>
                <select
                  id={fieldIds.service}
                  name="service"
                  required
                  disabled={isSubmitting}
                  value={values.service}
                  onChange={(event) =>
                    updateField("service", event.currentTarget.value)
                  }
                  aria-invalid={hasError("service")}
                  aria-describedby={describedBy("service")}
                  className={`${inputClasses} appearance-none`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service} className="bg-charcoal">
                      {service}
                    </option>
                  ))}
                </select>
                <FieldError
                  id={`${fieldIds.service}-error`}
                  message={errors.service}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={fieldIds.budget}
                className="text-sm font-medium text-warm-white"
              >
                Project Budget{" "}
                <span className="text-warm-white/55">(optional)</span>
              </label>
              <select
                id={fieldIds.budget}
                name="budget"
                disabled={isSubmitting}
                value={values.budget}
                onChange={(event) =>
                  updateField("budget", event.currentTarget.value)
                }
                className={`${inputClasses} appearance-none`}
              >
                <option value="" className="bg-charcoal">
                  Select an optional range
                </option>
                {budgetOptions.map((budget) => (
                  <option key={budget} value={budget} className="bg-charcoal">
                    {budget}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={fieldIds.projectDetails}
                className="text-sm font-medium text-warm-white"
              >
                Project Details <span aria-hidden="true">*</span>
                <span className="sr-only"> required</span>
              </label>
              <textarea
                id={fieldIds.projectDetails}
                name="projectDetails"
                required
                rows={5}
                disabled={isSubmitting}
                value={values.projectDetails}
                onChange={(event) =>
                  updateField("projectDetails", event.currentTarget.value)
                }
                aria-invalid={hasError("projectDetails")}
                aria-describedby={describedBy("projectDetails")}
                placeholder="Tell us about your idea, goals, or business challenge."
                className={`${inputClasses} min-h-32 resize-y`}
              />
              <FieldError
                id={`${fieldIds.projectDetails}-error`}
                message={errors.projectDetails}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-burnt-orange px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-amber-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {isSubmitting ? "Sending Inquiry..." : "Send Project Inquiry"}
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>

            {feedback?.type === "success" && (
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="text-sm leading-6 text-[#16A34A]"
              >
                {feedback.message}
              </p>
            )}

            {feedback?.type === "error" && (
              <div
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
                className="rounded-xl border border-red-300/30 bg-red-950/30 p-4 text-sm leading-6 text-warm-white/90"
              >
                <p>{feedback.message}</p>
                <p className="mt-2">
                  You can also email us directly at{" "}
                  <a
                    href={businessEmailLink}
                    className="font-semibold text-amber-gold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-gold"
                  >
                    {businessEmail}
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
