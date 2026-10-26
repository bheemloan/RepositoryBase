"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Calculator,
  Wallet,
  ShieldCheck,
  Zap,
  Landmark,
  Smartphone,
  ChartNoAxesCombined,
  BadgeCheck,
  Clock,
  FileCheck,
  ChevronDown,
  CircleDollarSign,
  PiggyBank,
  HandCoins,
} from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Landmark,
    title: "Multiple Loan Options",
    description:
      "Explore different loan categories and discover options that suit your financial needs.",
    color: "blue",
    link: "/loans/personal",
    linkText: "Explore loans",
  },
  {
    icon: Calculator,
    title: "Smart EMI Calculator",
    description:
      "Estimate your monthly installments, interest payable and total repayment amount.",
    color: "green",
    link: "/calculators",
    linkText: "Calculate EMI",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Information",
    description:
      "Understand available loan details, eligibility requirements, interest rates and terms.",
    color: "blue",
    link: "/loans/personal",
    linkText: "Learn more",
  },
  {
    icon: Zap,
    title: "Simple Loan Journey",
    description:
      "Navigate loan options with a simple and user-friendly experience on every device.",
    color: "green",
    link: "/loans/instant",
    linkText: "Get started",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Financial Planning Tools",
    description:
      "Use financial calculators to estimate returns and plan your savings more effectively.",
    color: "blue",
    link: "/calculators",
    linkText: "Explore tools",
  },
  {
    icon: Smartphone,
    title: "Mobile-Friendly Experience",
    description:
      "Explore loan information and financial tools from your mobile, tablet or computer.",
    color: "green",
    link: "/",
    linkText: "Explore website",
  },
];

const loanTypes = [
  { name: "Personal Loan", icon: Wallet, href: "/loans/personal" },
  { name: "Instant Loan", icon: Zap, href: "/loans/instant" },
  { name: "Business Loan", icon: Landmark, href: "/loans/business" },
  { name: "Home Loan", icon: HandCoins, href: "/loans/home" },
  { name: "Gold Loan", icon: CircleDollarSign, href: "/loans/gold" },
  { name: "Education Loan", icon: FileCheck, href: "/loans/education" },
];

const steps = [
  {
    number: "01",
    title: "Explore Your Options",
    description:
      "Browse loan categories and explore the options available for your needs.",
    icon: SearchIcon,
  },
  {
    number: "02",
    title: "Understand the Details",
    description:
      "Review eligibility criteria, interest rates, fees and repayment terms.",
    icon: FileCheck,
  },
  {
    number: "03",
    title: "Make an Informed Choice",
    description:
      "Compare relevant details and proceed to the lender when you are ready.",
    icon: BadgeCheck,
  },
];

function SearchIcon({ className }: { className?: string }) {
  return <CheckCircle2 className={className} />;
}

const faqs = [
  {
    question: "What is BheemLoan?",
    answer:
      "BheemLoan helps users explore loan options and access financial planning tools in one place. Loan approval and final terms are determined by the respective lender.",
  },
  {
    question: "What types of loans can I explore?",
    answer:
      "You can explore categories such as personal, instant, business, home, gold and education loans, subject to the services currently available on the website.",
  },
  {
    question: "Can I calculate my monthly EMI?",
    answer:
      "Yes. Use the EMI calculator to estimate monthly payments based on your loan amount, interest rate and repayment tenure. Actual lender terms may differ.",
  },
  {
    question: "Does using BheemLoan guarantee loan approval?",
    answer:
      "No. Exploring loan options does not guarantee approval. Each lender independently assesses your eligibility and makes the final lending decision.",
  },
];

export default function FeaturesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-700">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#f0f7ff] via-white to-emerald-50/70 px-4 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-16 lg:pb-24 lg:pt-24">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#047857]">
                Smarter Financial Decisions
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-5xl lg:text-6xl">
              Everything You Need for a{" "}
              <span className="bg-gradient-to-r from-[#0a2a4a] to-emerald-600 bg-clip-text text-transparent">
                Smarter Loan Journey
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Explore loan options, estimate your EMI and access useful
              financial tools — all through a simple, user-friendly experience
              with BheemLoan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/loans/personal"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0a1535] to-[#0a2a4a] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/15 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Explore Loan Options
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/calculators"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-6 py-3.5 text-sm font-bold text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-50"
              >
                <Calculator size={17} />
                Calculate EMI
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Easy to navigate
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-600" />
                Useful financial tools
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-blue-200/50 to-emerald-200/60 blur-2xl" />

            <div className="relative rounded-3xl border border-white bg-white/90 p-5 shadow-2xl shadow-[#0a1535]/10 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Your Financial Toolkit
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0a1535]">
                    Plan with Confidence
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <ChartNoAxesCombined size={25} />
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-100">
                    Monthly EMI Estimate
                  </span>
                  <Calculator size={20} className="text-emerald-300" />
                </div>
                <p className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  Plan Your EMI
                </p>
                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Estimate payments before choosing a loan.
                </p>
                <Link
                  href="/calculators"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#0a1535] transition hover:bg-emerald-50"
                >
                  Open Calculator <ArrowRight size={16} />
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0a2a4a] shadow-sm">
                    <Landmark size={21} />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#0a1535]">
                    Loan Options
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Explore loan categories
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <PiggyBank size={21} />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#0a1535]">
                    Savings Tools
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Plan your finances
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-100 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0a1535]">
                    Make informed decisions
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Review terms and eligibility before applying.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 top-16 hidden items-center gap-2 rounded-xl border border-emerald-100 bg-white p-3 shadow-lg sm:flex">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-sm font-bold text-[#0a1535]">
                Simple & Convenient
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Built Around Your Needs
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0a1535] sm:text-4xl">
              Features That Make a Difference
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Explore useful features designed to help you navigate loan
              information and financial planning more easily.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const green = feature.color === "green";

              return (
                <div
                  key={feature.title}
                  className={`group rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    green
                      ? "border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white hover:border-emerald-300 hover:shadow-emerald-900/5"
                      : "border-blue-100 bg-gradient-to-br from-blue-50/80 to-white hover:border-blue-200 hover:shadow-blue-900/5"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:scale-105 ${
                        green
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-[#0a2a4a]"
                      }`}
                    >
                      <Icon size={27} strokeWidth={1.8} />
                    </div>
                    <span className="text-sm font-extrabold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#0a1535]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-600">
                    {feature.description}
                  </p>

                  <Link
                    href={feature.link}
                    className={`mt-5 inline-flex items-center gap-2 text-sm font-bold transition group-hover:gap-3 ${
                      green ? "text-emerald-700" : "text-[#0a2a4a]"
                    }`}
                  >
                    {feature.linkText}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOAN CATEGORIES */}
      <section className="border-y border-slate-100 bg-gradient-to-br from-[#f4f8ff] via-white to-emerald-50/60 px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Explore Possibilities
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0a1535] sm:text-4xl">
              Find Loan Categories That Fit Your Needs
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Every financial need is different. Explore the available loan
              categories and review their details to decide which options may
              work for you.
            </p>
            <Link
              href="/loans/personal"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0a1535] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              Browse Loan Options <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {loanTypes.map((loan, index) => {
              const Icon = loan.icon;
              const green = index % 2 === 1;

              return (
                <Link
                  key={loan.name}
                  href={loan.href}
                  className={`group rounded-2xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${
                    green
                      ? "border-emerald-100 bg-emerald-50/70 hover:border-emerald-300"
                      : "border-blue-100 bg-white hover:border-blue-200"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:scale-105 ${
                      green
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-blue-50 text-[#0a2a4a]"
                    }`}
                  >
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#0a1535] sm:text-base">
                    {loan.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Explore
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-emerald-600 transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINANCIAL TOOLS */}
      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-900 p-7 text-white sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                  <Calculator size={15} />
                  FINANCIAL CALCULATORS
                </div>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Plan Better with Smart Financial Tools
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-blue-100/80">
                  Estimate loan repayments and explore savings calculations
                  before making financial decisions. Use estimates as a starting
                  point and confirm actual terms with your provider.
                </p>
                <Link
                  href="/calculators"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-400 px-5 py-3.5 text-sm font-extrabold text-[#062b2a] transition hover:brightness-110"
                >
                  Explore Calculators <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Calculator,
                    title: "EMI Calculator",
                    desc: "Estimate loan payments",
                  },
                  {
                    icon: ChartNoAxesCombined,
                    title: "SIP Calculator",
                    desc: "Estimate investment growth",
                  },
                  {
                    icon: PiggyBank,
                    title: "FD Calculator",
                    desc: "Estimate fixed deposit returns",
                  },
                  {
                    icon: Wallet,
                    title: "RD Calculator",
                    desc: "Estimate recurring deposit returns",
                  },
                ].map((tool) => {
                  const Icon = tool.icon;

                  return (
                    <div
                      key={tool.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition hover:bg-white/[0.12] sm:p-5"
                    >
                      <Icon size={25} className="text-emerald-300" />
                      <h3 className="mt-4 text-sm font-bold sm:text-base">
                        {tool.title}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-blue-100/70">
                        {tool.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gradient-to-b from-white to-blue-50/60 px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Simple Steps
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0a1535] sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Start by exploring the information you need, then make your next
              financial decision with greater clarity.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                      <Icon size={27} />
                    </div>
                    <span className="text-4xl font-black text-slate-100">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#0a1535]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="px-4 py-14 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-blue-50 p-6 sm:p-9 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
              <ShieldCheck size={29} />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#0a1535] sm:text-2xl">
                Make Informed Financial Decisions
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                Review interest rates, fees, eligibility criteria and repayment
                terms carefully. Final approval and loan conditions depend on
                the lender.
              </p>
            </div>
          </div>
          <Link
            href="/loans/personal"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0a1535] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            Explore Loans <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-slate-50/80 px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Need to Know
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0a1535] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Find answers to common questions about BheemLoan and its features.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-4">
              <Clock size={22} className="shrink-0 text-emerald-600" />
              <p className="text-sm text-slate-600">
                Clear information helps you make more informed choices.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen ? "border-emerald-200 shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm font-bold leading-6 text-[#0a1535] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-emerald-600 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5">
                      <p className="text-sm leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 -left-10 h-64 w-64 rounded-full border-[35px] border-emerald-300/10" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-emerald-300">
              <Zap size={28} />
            </div>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Explore Your Options?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100/80">
              Explore available loan categories and financial tools to help you
              take the next step with confidence.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/loans/personal"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
              >
                Explore Loans <ArrowRight size={17} />
              </Link>
              <Link
                href="/calculators"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/15"
              >
                <Calculator size={17} />
                Try Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
