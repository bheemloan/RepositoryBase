"use client";

import Link from "next/link";
import {
  ArrowRight,
  Smartphone,
  ShieldCheck,
  Calculator,
  Landmark,
  CheckCircle2,
  Wallet,
  ChartNoAxesCombined,
  Bell,
  ChevronRight,
  Zap,
  Clock3,
  Sparkles,
  Download,
  LockKeyhole,
  PiggyBank,
} from "lucide-react";

const benefits = [
  {
    icon: Landmark,
    title: "Explore Loan Options",
    description:
      "Discover loan categories and review options that may suit your needs.",
    color: "blue",
  },
  {
    icon: Calculator,
    title: "Calculate Your EMI",
    description:
      "Estimate monthly payments, interest and total repayment amounts.",
    color: "green",
  },
  {
    icon: ShieldCheck,
    title: "Clear Loan Information",
    description:
      "Review eligibility criteria, interest rates, fees and lender terms.",
    color: "blue",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Plan Your Finances",
    description:
      "Use financial calculators to estimate savings and investment outcomes.",
    color: "green",
  },
];

const appFeatures = [
  {
    icon: Zap,
    title: "Simple Experience",
    description: "Easy navigation designed around your needs.",
  },
  {
    icon: Clock3,
    title: "Convenient Access",
    description: "Explore financial information at your convenience.",
  },
  {
    icon: LockKeyhole,
    title: "Informed Choices",
    description: "Review relevant details before proceeding to a lender.",
  },
];

const loanTypes = [
  { name: "Personal Loan", icon: Wallet, href: "/loans/personal" },
  { name: "Instant Loan", icon: Zap, href: "/loans/instant" },
  { name: "Home Loan", icon: Landmark, href: "/loans/home" },
  { name: "Financial Tools", icon: Calculator, href: "/calculators" },
];

const steps = [
  {
    number: "01",
    title: "Explore",
    description: "Browse loan categories and financial tools.",
    icon: Smartphone,
  },
  {
    number: "02",
    title: "Review",
    description: "Understand eligibility, rates and repayment terms.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Proceed",
    description: "Continue with the lender when you are ready.",
    icon: CheckCircle2,
  },
];

export default function BheemLoanAppPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#eef5ff] via-white to-emerald-50/80 px-4 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-16">
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
              <Smartphone size={14} />
              BheemLoan Digital Experience
            </div>

            <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Your Loan Journey,
              <span className="mt-1 block bg-gradient-to-r from-[#0a2a4a] to-emerald-600 bg-clip-text text-transparent">
                Made Simpler
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Explore loan options, estimate your EMI and access useful
              financial tools through BheemLoan's convenient digital experience.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/loans/personal"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0a1535] to-[#0a2a4a] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-950/10 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Explore Loan Options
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

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 sm:text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Simple navigation
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Useful financial tools
              </span>
            </div>
          </div>

          {/* COMPACT PHONE MOCKUP */}
          <div className="relative mx-auto w-full max-w-[350px]">
            <div className="absolute inset-10 rounded-full bg-gradient-to-br from-blue-300/40 to-emerald-300/50 blur-3xl" />

            <div className="relative mx-auto w-[290px] rounded-[2rem] border-[6px] border-[#0a1535] bg-[#0a1535] p-1.5 shadow-xl shadow-[#0a1535]/20 sm:w-[340px]">
              <div className="overflow-hidden rounded-[1.9rem] bg-[#f7fafc]">
                <div className="flex h-6 items-center justify-center bg-[#0a1535]">
                  <div className="h-3.5 w-16 rounded-full bg-black" />
                </div>

                <div className="px-3 pb-2 pt-1.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] text-slate-500">Welcome to</p>
                      <h2 className="text-base font-extrabold text-[#0a1535]">
                        Bheem<span className="text-emerald-600">Loan</span>
                      </h2>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0a1535] shadow-sm">
                      <Bell size={14} />
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-800 p-3.5 text-white">
                    <div className="flex items-center gap-1.5 text-emerald-200">
                      <Sparkles size={12} />
                      <span className="text-[9px] font-semibold">
                        YOUR FINANCIAL TOOLKIT
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-extrabold leading-6">
                      Find Options.
                      <br />
                      Plan Better.
                    </h3>

                    <p className="mt-1.5 text-[9px] leading-4 text-blue-100">
                      Take your next financial step with more clarity.
                    </p>

                    <Link
                      href="/calculators"
                      className="mt-3 flex items-center justify-between rounded-lg bg-white/10 p-2.5"
                    >
                      <div>
                        <p className="text-[9px] text-blue-100">
                          Plan your payments
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold">
                          EMI Calculator
                        </p>
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400 text-[#0a1535]">
                        <Calculator size={16} />
                      </div>
                    </Link>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="text-[11px] font-extrabold text-[#0a1535]">
                      Explore Options
                    </h3>
                    <span className="text-[9px] font-semibold text-emerald-700">
                      View all
                    </span>
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {loanTypes.map((loan, index) => {
                      const Icon = loan.icon;
                      const green = index % 2 === 1;

                      return (
                        <Link
                          key={loan.name}
                          href={loan.href}
                          className="rounded-lg border border-slate-100 bg-white p-2.5 transition hover:border-emerald-200"
                        >
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                              green
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-blue-50 text-[#0a2a4a]"
                            }`}
                          >
                            <Icon size={15} />
                          </div>
                          <p className="mt-2 text-[9px] font-bold text-[#0a1535]">
                            {loan.name}
                          </p>
                          <div className="mt-1 flex justify-end text-emerald-600">
                            <ChevronRight size={12} />
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 p-2.5">
                    <ShieldCheck
                      size={16}
                      className="shrink-0 text-emerald-700"
                    />
                    <p className="text-[9px] leading-4 text-slate-600">
                      Review lender terms before applying.
                    </p>
                  </div>

                  <div className="mt-3 flex justify-around border-t border-slate-200 pt-2.5 text-[8px] font-semibold text-slate-500">
                    <span className="text-emerald-700">Home</span>
                    <span>Loans</span>
                    <span>Tools</span>
                    <span>Profile</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -left-1 top-20 hidden items-center gap-2 rounded-xl border border-blue-100 bg-white p-2.5 shadow-lg sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#0a2a4a]">
                <Calculator size={17} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#0a1535]">
                  EMI Calculator
                </p>
                <p className="text-[9px] text-slate-500">Plan your payments</p>
              </div>
            </div>

            <div className="absolute -right-1 bottom-16 hidden items-center gap-2 rounded-xl border border-emerald-100 bg-white p-2.5 shadow-lg sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <ShieldCheck size={17} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#0a1535]">
                  Informed Choices
                </p>
                <p className="text-[9px] text-slate-500">Review loan details</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPACT BENEFIT CARDS */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              The BheemLoan Experience
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Everything You Need, in One Place
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Explore loan information and financial tools through a simple,
              convenient experience.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              const green = benefit.color === "green";

              return (
                <div
                  key={benefit.title}
                  className={`rounded-xl border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    green
                      ? "border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white hover:shadow-emerald-900/5"
                      : "border-blue-100 bg-gradient-to-br from-blue-50/80 to-white hover:shadow-blue-900/5"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      green
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-blue-100 text-[#0a2a4a]"
                    }`}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-3.5 text-base font-bold text-[#0a1535]">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-slate-100 bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/60 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Easy Steps
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Start Your Journey in 3 Steps
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Icon size={22} />
                    </div>
                    <span className="text-3xl font-black text-slate-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0a1535]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APP BENEFITS */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Designed for Convenience
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold leading-tight text-[#0a1535] sm:text-3xl">
              Your Financial Journey, Made Easier
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Whether you're exploring loan options or estimating monthly
              payments, BheemLoan brings helpful information and tools together
              in one convenient digital experience.
            </p>

            <div className="mt-6 space-y-4">
              {appFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0a1535]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-[#f0f7ff] via-white to-emerald-50 p-5 sm:p-7">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-200/30 blur-2xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0a1535] to-emerald-700 text-white shadow-md">
                <Smartphone size={24} />
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-[#0a1535]">
                BheemLoan App
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore loan information and financial tools through our website
                while app availability details are being finalized.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-700">
                <Clock3 size={15} />
                App availability updates coming soon
              </div>

              <div className="mt-5">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0a1535] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  Visit Website
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 pb-10 sm:px-8 sm:pb-14 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 px-5 py-9 text-center sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-emerald-300">
              <Download size={23} />
            </div>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Your Next Financial Step Starts Here
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100/80">
              Explore available loan options and financial calculators to help
              you make informed decisions.
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/loans/personal"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
              >
                Explore Loans
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/calculators"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                <Calculator size={16} />
                Try Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
