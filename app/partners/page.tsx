"use client";

import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  Building2,
  Users,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Mail,
  Globe,
  Headphones,
  BadgeCheck,
  Network,
  Send,
  BriefcaseBusiness,
  CircleHelp,
} from "lucide-react";

const partnerTypes = [
  {
    title: "Banks & NBFCs",
    description:
      "Explore opportunities to connect eligible customers with suitable lending products.",
    icon: Building2,
    tag: "Lending Institutions",
  },
  {
    title: "Digital Lending Platforms",
    description:
      "Discuss technology-led integrations and streamlined customer journeys.",
    icon: Network,
    tag: "Technology",
  },
  {
    title: "Business & Distribution Partners",
    description:
      "Explore responsible customer referrals and mutually beneficial business opportunities.",
    icon: BriefcaseBusiness,
    tag: "Business Growth",
  },
];

const benefits = [
  {
    title: "Reach Relevant Customers",
    description:
      "Explore ways to introduce your financial products to customers looking for credit options.",
    icon: Users,
  },
  {
    title: "Technology Collaboration",
    description:
      "Discuss integration opportunities that may improve application and referral workflows.",
    icon: Globe,
  },
  {
    title: "Transparent Discussions",
    description:
      "Define expectations, responsibilities, eligibility criteria and commercial terms together.",
    icon: ShieldCheck,
  },
  {
    title: "Ongoing Coordination",
    description:
      "Set up a clear communication process for enquiries, follow-ups and partnership reviews.",
    icon: Headphones,
  },
];

const partnershipSteps = [
  {
    number: "01",
    title: "Send an enquiry",
    description:
      "Tell us about your organisation and the collaboration you have in mind.",
  },
  {
    number: "02",
    title: "Discuss the opportunity",
    description:
      "Share your requirements, product details and proposed business model.",
  },
  {
    number: "03",
    title: "Review and evaluate",
    description:
      "Both parties can assess suitability, compliance and integration needs.",
  },
  {
    number: "04",
    title: "Agree on next steps",
    description:
      "Move forward only after the terms and required approvals are agreed.",
  },
];

const placeholderLogos = [
  { label: "Partner Logo Placeholder", number: "01" },
  { label: "Partner Logo Placeholder", number: "02" },
  { label: "Partner Logo Placeholder", number: "03" },
  { label: "Partner Logo Placeholder", number: "04" },
  { label: "Partner Logo Placeholder", number: "05" },
  { label: "Partner Logo Placeholder", number: "06" },
];

export default function PartnersPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-700">
      {/* HERO */}
      <section className="relative border-b border-slate-100 bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              <Handshake size={14} />
              Partnership Opportunities
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Let&apos;s Build
              <span className="block text-emerald-600">
                Better Financial Connections
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              BheemLoan welcomes enquiries from financial institutions, lending
              platforms and businesses interested in exploring potential
              collaboration opportunities.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:partnerships@yourdomain.com?subject=BheemLoan%20Partnership%20Enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Enquire About Partnership
                <ArrowRight size={16} />
              </a>

              <a
                href="#partnership-types"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#0a1535] transition hover:border-emerald-300 hover:bg-emerald-50"
              >
                Explore Opportunities
              </a>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-slate-500">
              Partnership discussions are subject to review, due diligence and
              mutually agreed terms.
            </p>
          </div>

          {/* VISUAL CARD */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-blue-950/5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Partnership Network
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#0a1535]">
                  Collaboration Starts Here
                </h2>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Handshake size={23} />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                <Building2 size={21} className="text-emerald-700" />
                <p className="mt-3 text-sm font-bold text-[#0a1535]">
                  Financial Institutions
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  Banks, NBFCs and lenders
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <Network size={21} className="text-[#0a2a4a]" />
                <p className="mt-3 text-sm font-bold text-[#0a1535]">
                  Business Partners
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  Platforms and distributors
                </p>
              </div>

              <div className="col-span-2 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />
                <div>
                  <p className="text-sm font-bold text-[#0a1535]">
                    Responsible Collaboration
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Every potential relationship can be evaluated for
                    suitability, customer experience and applicable compliance
                    requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER LOGO PLACEHOLDERS */}
      <section className="px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
                Partner Showcase
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
                Our Partner Network
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                This section is ready for approved partner logos once the
                relevant partnerships are confirmed.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-800">
              <CircleHelp size={13} />
              Demo placeholders
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {placeholderLogos.map((item) => (
              <div
                key={item.number}
                className="flex min-h-[112px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 text-center transition hover:border-emerald-300 hover:bg-emerald-50/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400">
                  <Building2 size={21} />
                </div>
                <p className="mt-3 text-[11px] font-bold text-[#0a1535]">
                  {item.label}
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Slot {item.number}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[11px] leading-5 text-slate-500">
            These cards are placeholders only. They do not represent existing
            partners, endorsements or confirmed commercial relationships.
          </p>
        </div>
      </section>

      {/* PARTNER TYPES */}
      <section
        id="partnership-types"
        className="border-y border-slate-100 bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-12 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Who Can Connect
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Explore Partnership Opportunities
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              If your organisation works in lending, financial technology or
              distribution, get in touch to discuss a possible fit.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {partnerTypes.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-100">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#0a2a4a]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-extrabold text-[#0a1535]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <a
                    href={`mailto:partnerships@yourdomain.com?subject=${encodeURIComponent(
                      `BheemLoan Partnership Enquiry - ${item.title}`,
                    )}`}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    Discuss an opportunity
                    <ArrowRight size={14} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Working Together
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Potential Benefits of Collaboration
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Partnership outcomes depend on the business model, technical
              feasibility, customer needs and agreed terms.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-100 bg-gradient-to-br from-white to-emerald-50/40 p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-[#0a1535]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-slate-100 bg-gradient-to-br from-blue-50/60 via-white to-emerald-50/60 px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              How It Works
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Start a Partnership Conversation
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm shadow-blue-950/[0.03]"
              >
                <span className="text-2xl font-black text-emerald-600">
                  {step.number}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-[#0a1535]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS ENQUIRY CTA */}
      <section className="px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                <Mail size={13} />
                Business Enquiries
              </span>

              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                Have a Partnership Idea?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/80">
                Share your organisation details, proposed collaboration and
                contact information. Our business team can review your enquiry
                and discuss possible next steps.
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-blue-100/80">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Business enquiries
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-300" />
                  Collaboration discussions
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="mailto:partnerships@yourdomain.com?subject=BheemLoan%20Business%20Enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
              >
                <Send size={16} />
                Send Business Enquiry
                <ArrowRight size={16} />
              </a>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                Back to BheemLoan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <footer className="border-t border-slate-100 px-4 py-5 text-center">
        <p className="mx-auto max-w-4xl text-[11px] leading-5 text-slate-500">
          This page describes potential collaboration opportunities only. It
          does not confirm any partnership, lender relationship, endorsement or
          product availability. All arrangements are subject to verification,
          due diligence, applicable laws and mutually agreed written terms.
        </p>
      </footer>
    </main>
  );
}
