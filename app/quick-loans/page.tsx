"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Wallet,
  BriefcaseBusiness,
  Smartphone,
  Calculator,
  IndianRupee,
  FileText,
  UserCheck,
  ChevronRight,
  BadgeCheck,
  CircleHelp,
  Zap,
} from "lucide-react";

const loanOptions = [
  {
    title: "Instant Loan",
    description:
      "Explore short-term borrowing options for planned or unexpected expenses.",
    icon: Zap,
    amount: "As per lender",
    href: "/loans/instant",
    tag: "Quick Access",
    color: "green",
  },
  {
    title: "Personal Loan",
    description:
      "Explore financing options for personal expenses and important plans.",
    icon: Wallet,
    amount: "As per lender",
    href: "/loans/personal",
    tag: "Flexible Use",
    color: "blue",
  },
  {
    title: "Business Loan",
    description:
      "Explore funding options for eligible business needs and growth plans.",
    icon: BriefcaseBusiness,
    amount: "As per lender",
    href: "/loans/business",
    tag: "Business Needs",
    color: "green",
  },
];

const eligibilityItems = [
  {
    icon: UserCheck,
    title: "Age Criteria",
    description:
      "Applicants must meet the minimum and maximum age requirements of the lender.",
  },
  {
    icon: IndianRupee,
    title: "Income Requirements",
    description:
      "Regular income or business earnings may be required, depending on the loan.",
  },
  {
    icon: FileText,
    title: "Required Documents",
    description:
      "Identity, address, income and other documents may be requested by the lender.",
  },
  {
    icon: ShieldCheck,
    title: "Credit Profile",
    description:
      "Lenders may review your credit history, repayment capacity and existing obligations.",
  },
];

const steps = [
  {
    number: "01",
    title: "Explore Options",
    description: "Browse loan categories and compare available information.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Review the lender's criteria and prepare the required details.",
  },
  {
    number: "03",
    title: "Apply with Lender",
    description: "Continue to the lender and follow its application process.",
  },
];

export default function QuickLoansPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-11 sm:px-8 sm:py-14 lg:px-16 lg:py-16">
        <div className="pointer-events-none absolute -right-16 -top-12 h-60 w-60 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
              <Zap size={14} />
              Quick Loan Options
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Need Funds?
              <span className="mt-1 block bg-gradient-to-r from-[#0a2a4a] to-emerald-600 bg-clip-text text-transparent">
                Explore Your Options.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Discover loan options for personal expenses and business needs.
              Review eligibility, understand the terms and make informed
              financial decisions with BheemLoan.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/loans/instant"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a1535] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700"
              >
                Explore Quick Loans
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/calculators"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
              >
                <Calculator size={16} />
                Calculate EMI
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-600 sm:text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Explore loan options
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Understand eligibility
              </span>
            </div>
          </div>

          {/* HERO SUMMARY CARD */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Your next financial step
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0a1535]">
                    Find a Suitable Option
                  </h2>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Wallet size={22} />
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-800 p-4 text-white">
                <div className="flex items-center gap-2 text-emerald-200">
                  <ShieldCheck size={17} />
                  <span className="text-xs font-semibold">
                    Make an informed choice
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-extrabold">
                  Compare Before You Apply
                </h3>

                <p className="mt-2 text-xs leading-5 text-blue-100">
                  Check interest rates, fees, repayment terms and eligibility
                  with the lender before proceeding.
                </p>

                <Link
                  href="/loans/personal"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
                >
                  View Loan Options
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0a2a4a]">
                    <Clock3 size={17} />
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#0a1535]">
                    Convenient
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    Explore options online
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-emerald-700">
                    <BadgeCheck size={17} />
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#0a1535]">
                    Informed
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">
                    Review lender terms
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN OPTIONS */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
                Explore Loans
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
                Find a Loan for Your Needs
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Start with a loan category and explore the details that matter
                to you.
              </p>
            </div>

            <Link
              href="/calculators"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-[#0a1535]"
            >
              Calculate EMI <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {loanOptions.map((loan) => {
              const Icon = loan.icon;
              const green = loan.color === "green";

              return (
                <article
                  key={loan.title}
                  className={`group rounded-xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${
                    green
                      ? "border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white hover:shadow-emerald-900/5"
                      : "border-blue-100 bg-gradient-to-br from-blue-50/80 to-white hover:shadow-blue-900/5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        green
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-[#0a2a4a]"
                      }`}
                    >
                      <Icon size={22} />
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        green
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-blue-100 text-[#0a2a4a]"
                      }`}
                    >
                      {loan.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-[#0a1535]">
                    {loan.title}
                  </h3>

                  <p className="mt-2 min-h-[60px] text-xs leading-6 text-slate-600">
                    {loan.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3">
                    <div>
                      <p className="text-[11px] text-slate-500">Loan amount</p>
                      <p className="mt-1 text-sm font-bold text-[#0a1535]">
                        {loan.amount}
                      </p>
                    </div>

                    <Link
                      href={loan.href}
                      aria-label={`Explore ${loan.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm transition group-hover:bg-emerald-600 group-hover:text-white"
                    >
                      <ArrowRight size={17} />
                    </Link>
                  </div>

                  <Link
                    href={loan.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-[#0a1535]"
                  >
                    Explore {loan.title}
                    <ChevronRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            Loan availability, amount, approval and disbursal timelines depend
            on the lender and applicant profile.
          </p>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="border-y border-slate-100 bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Before You Apply
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Check the Basic Eligibility Criteria
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Requirements vary across lenders. These are common factors to
              review before starting an application.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {eligibilityItems.map((item, index) => {
              const Icon = item.icon;
              const green = index % 2 === 1;

              return (
                <div
                  key={item.title}
                  className={`rounded-xl border p-4 ${
                    green
                      ? "border-emerald-100 bg-emerald-50/70"
                      : "border-blue-100 bg-white"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      green
                        ? "bg-white text-emerald-700"
                        : "bg-blue-50 text-[#0a2a4a]"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-[#0a1535]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-100 bg-white p-4">
            <InfoIcon />
            <div>
              <h3 className="text-sm font-bold text-[#0a1535]">Keep in mind</h3>
              <p className="mt-1 text-xs leading-6 text-slate-600">
                Meeting basic criteria does not guarantee loan approval. Lenders
                make the final decision after reviewing your application,
                documents and repayment capacity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Simple Steps
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              How to Get Started
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <CheckCircle2 size={21} />
                  </div>
                  <span className="text-3xl font-black text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#0a1535]">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/70 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-7 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Helpful Information
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            <details className="group rounded-xl border border-slate-100 bg-white p-4 open:border-emerald-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                What is a quick loan?
                <ChevronRight
                  size={17}
                  className="shrink-0 text-emerald-700 transition group-open:rotate-90"
                />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                A quick loan is a loan product marketed for a convenient
                application process. Processing and disbursal times depend on
                the lender, documentation and eligibility checks.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-100 bg-white p-4 open:border-emerald-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                What documents might I need?
                <ChevronRight
                  size={17}
                  className="shrink-0 text-emerald-700 transition group-open:rotate-90"
                />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                Depending on the lender, you may need identity and address
                proof, income documents, bank details and other supporting
                information.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-100 bg-white p-4 open:border-emerald-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                Does exploring a loan guarantee approval?
                <ChevronRight
                  size={17}
                  className="shrink-0 text-emerald-700 transition group-open:rotate-90"
                />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                No. Eligibility information is only a guide. The lender assesses
                the application and decides whether to approve it.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-100 bg-white p-4 open:border-emerald-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                How can I estimate my monthly EMI?
                <ChevronRight
                  size={17}
                  className="shrink-0 text-emerald-700 transition group-open:rotate-90"
                />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                Visit the EMI calculator, enter your loan amount, interest rate
                and tenure to estimate monthly payments and total interest.
              </p>
              <Link
                href="/calculators"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700"
              >
                Open EMI Calculator <ArrowRight size={14} />
              </Link>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 px-5 py-9 text-center sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border-[24px] border-white/5" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <Smartphone size={23} />
            </div>

            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              Ready to Explore Your Options?
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100/80">
              Review available loan options, compare terms and plan your
              repayment before making a decision.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/loans/personal"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
              >
                Explore Personal Loans
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/calculators"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                <Calculator size={16} />
                Calculate EMI
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoIcon() {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
      <CircleHelp size={19} />
    </div>
  );
}
