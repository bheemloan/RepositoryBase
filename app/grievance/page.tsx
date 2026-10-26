"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  MessageSquareText,
  FileText,
  Clock3,
  CheckCircle2,
  CircleHelp,
  Mail,
  Phone,
  AlertCircle,
  Send,
  ClipboardList,
  Headset,
  Info,
} from "lucide-react";

const complaintCategories = [
  "Loan Application",
  "Eligibility or Loan Offer",
  "Lender or Financial Partner",
  "Website or Technical Issue",
  "Privacy or Data Concern",
  "Customer Support",
  "Other",
];

const grievanceSteps = [
  {
    number: "01",
    title: "Submit your complaint",
    description:
      "Provide your contact details, complaint category and a clear description of the issue.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Review and assessment",
    description:
      "The grievance team should review the complaint and identify the relevant department or partner, where applicable.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Response and resolution",
    description:
      "The responsible team should communicate the next steps and any resolution through the configured contact channel.",
    icon: MessageSquareText,
  },
];

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0a1535] outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

export default function GrievancePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");

  function validateForm() {
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = "Please enter your full name.";
    } else if (name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!category) {
      nextErrors.category = "Please select a complaint category.";
    }

    if (message.trim().length < 20) {
      nextErrors.message =
        "Please describe your complaint in at least 20 characters.";
    } else if (message.trim().length > 3000) {
      nextErrors.message = "Message must be 3000 characters or fewer.";
    }

    if (referenceNumber.trim().length > 100) {
      nextErrors.referenceNumber =
        "Reference number must be 100 characters or fewer.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");

    if (!validateForm()) return;

    // BACKEND INTEGRATION REQUIRED:
    // Replace this block with a POST request to your grievance API.
    // Example endpoint: POST /api/grievance
    // Do not display a success message until the server confirms
    // that the complaint has been accepted and saved.

    setStatus(
      "Your details passed validation, but this form is not connected to a submission API. Your complaint has NOT been sent or saved. Please contact the responsible support team through an officially verified channel.",
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-700">
      {/* HERO */}
      <section className="border-b border-slate-100 bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-8 sm:px-8 sm:py-11 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-emerald-700"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>

          <div className="mt-6 grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                <ShieldCheck size={14} />
                Customer Grievance Support
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
                We&apos;re Here to
                <span className="block text-emerald-600">Listen and Help</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Have a concern about a loan enquiry, application or your
                experience with BheemLoan? Share the details so the responsible
                team can review your concern.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:min-w-64">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Headset size={25} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#0a1535]">
                  Grievance Assistance
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Share clear details for review
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="px-4 py-8 sm:px-8 sm:py-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-[1fr_320px]">
          {/* COMPLAINT FORM */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <MessageSquareText size={21} />
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-[#0a1535] sm:text-2xl">
                Raise a Complaint
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Fields marked with * are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs font-bold text-[#0a1535]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={inputClass}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-xs font-bold text-[#0a1535]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={inputClass}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="category"
                    className="text-xs font-bold text-[#0a1535]"
                  >
                    Complaint Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className={inputClass}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={
                      errors.category ? "category-error" : undefined
                    }
                  >
                    <option value="">Select a category</option>
                    {complaintCategories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p
                      id="category-error"
                      className="mt-1 text-xs text-red-600"
                    >
                      {errors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="referenceNumber"
                    className="text-xs font-bold text-[#0a1535]"
                  >
                    Reference Number{" "}
                    <span className="font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="referenceNumber"
                    name="referenceNumber"
                    value={referenceNumber}
                    onChange={(event) => setReferenceNumber(event.target.value)}
                    className={inputClass}
                    placeholder="Application or ticket ID"
                    aria-invalid={Boolean(errors.referenceNumber)}
                    aria-describedby={
                      errors.referenceNumber ? "reference-error" : undefined
                    }
                  />
                  {errors.referenceNumber && (
                    <p
                      id="reference-error"
                      className="mt-1 text-xs text-red-600"
                    >
                      {errors.referenceNumber}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="message"
                      className="text-xs font-bold text-[#0a1535]"
                    >
                      Complaint Details *
                    </label>
                    <span className="text-[10px] text-slate-400">
                      {message.length}/3000
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={3000}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className={`${inputClass} resize-y`}
                    placeholder="Explain the issue, relevant dates and the help you need (minimum 20 characters)."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 p-3">
                <Info size={16} className="mt-0.5 shrink-0 text-[#0a2a4a]" />
                <p className="text-[11px] leading-5 text-slate-600">
                  Do not include passwords, OTPs, full card details or other
                  sensitive authentication information in your complaint.
                </p>
              </div>

              {status && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3"
                >
                  <AlertCircle
                    size={17}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />
                  <p className="text-xs leading-5 text-amber-900">{status}</p>
                </div>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 sm:w-auto"
              >
                Validate Complaint
                <ArrowRight size={16} />
              </button>

              <p className="mt-3 text-[10px] leading-5 text-slate-500">
                API integration required. This demo validates the form in your
                browser only and does not send or store complaints.
              </p>
            </form>
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-4">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-700">
                <ShieldCheck size={21} />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#0a1535]">
                Before You Submit
              </h3>
              <ul className="mt-3 space-y-3">
                {[
                  "Describe the issue clearly.",
                  "Include relevant dates and reference details.",
                  "Avoid sharing confidential authentication data.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-emerald-700"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0a2a4a]">
                <Mail size={20} />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#0a1535]">
                Need Assistance?
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Use the official contact details published by BheemLoan to reach
                the responsible support team.
              </p>
              <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] leading-5 text-amber-900">
                Add your verified grievance email and support number here before
                publishing this page.
              </p>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0a2a4a]">
                <Clock3 size={20} />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#0a1535]">
                Response Timeline
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Response timelines depend on the applicable grievance policy and
                the team responsible for the issue.
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[#0a1535]">
                No specific turnaround time is promised on this demo page.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* GRIEVANCE PROCESS */}
      <section className="border-y border-slate-100 bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Our Process
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              How Grievances Can Be Handled
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              A suggested process for receiving, reviewing and responding to
              customer concerns once the grievance workflow is implemented.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {grievanceSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm shadow-blue-950/[0.03]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-emerald-600">
                      {step.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Icon size={21} />
                    </div>
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-[#0a1535]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <Info size={18} className="mt-0.5 shrink-0 text-amber-700" />
            <p className="text-xs leading-6 text-amber-900">
              <strong>Implementation note:</strong> This is a proposed workflow,
              not confirmation that a grievance-management system or response
              SLA is currently active. Connect a backend, define ownership and
              publish an approved grievance policy before describing this as an
              operational service.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 py-9 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0a1535] to-emerald-800 p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              BheemLoan Support
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
              Your Concern Deserves Attention
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
              Use verified contact information and the appropriate support
              channel while backend grievance submission is being configured.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
          >
            Back to Home
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 px-4 py-4 text-center text-[11px] leading-5 text-slate-500">
        BheemLoan grievance form UI demo. Submission, acknowledgement, tracking
        and resolution require backend and operational integration.
      </footer>
    </main>
  );
}
