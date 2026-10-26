"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Calculator,
  Wallet,
  House,
  CarFront,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  Percent,
  CalendarDays,
  RotateCcw,
  TrendingUp,
  ShieldCheck,
  Info,
  PiggyBank,
} from "lucide-react";

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const loanOptions = [
  {
    name: "Personal Loan",
    description: "For your personal needs",
    icon: Wallet,
    amount: 500000,
    rate: 12,
    years: 5,
    color: "blue",
  },
  {
    name: "Home Loan",
    description: "Plan your dream home",
    icon: House,
    amount: 2500000,
    rate: 8.5,
    years: 20,
    color: "green",
  },
  {
    name: "Car Loan",
    description: "Plan your vehicle purchase",
    icon: CarFront,
    amount: 800000,
    rate: 9.5,
    years: 5,
    color: "blue",
  },
];

export default function CalculatorsPage() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [years, setYears] = useState(5);

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const emi =
    monthlyRate === 0
      ? amount / months
      : (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;
  const principalPercent = totalPayment > 0 ? (amount / totalPayment) * 100 : 0;
  const interestPercent = 100 - principalPercent;

  const resetCalculator = () => {
    setAmount(500000);
    setRate(10.5);
    setYears(5);
  };

  const applyLoanOption = (option: (typeof loanOptions)[number]) => {
    setAmount(option.amount);
    setRate(option.rate);
    setYears(option.years);
    document
      .getElementById("emi-calculator")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-11 sm:px-8 sm:py-14 lg:px-16">
        <div className="pointer-events-none absolute -right-16 -top-12 h-60 w-60 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
              <Calculator size={14} />
              Free Financial Tools
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Plan Smarter.
              <span className="mt-1 block bg-gradient-to-r from-[#0a2a4a] to-emerald-600 bg-clip-text text-transparent">
                Calculate Better.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Calculate your monthly loan EMI, understand your interest costs
              and plan your finances with BheemLoan&apos;s easy-to-use financial
              calculator.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#emi-calculator"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0a1535] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700"
              >
                Calculate Your EMI
                <ArrowRight size={16} />
              </a>

              <a
                href="#loan-types"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
              >
                Explore Calculators
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 sm:text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Free to use
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Instant estimates
              </span>
            </div>
          </div>

          {/* HERO SUMMARY CARD */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Your EMI at a glance
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0a1535]">
                    Smart Loan Planning
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <TrendingUp size={22} />
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-800 p-4 text-white">
                <p className="text-xs text-blue-100">Estimated monthly EMI</p>
                <p className="mt-2 text-3xl font-extrabold sm:text-4xl">
                  {formatINR(emi)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-emerald-100">
                    {years} year{years > 1 ? "s" : ""} tenure
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-blue-100">
                    {rate}% interest
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Wallet size={14} className="text-[#0a2a4a]" />
                    Loan Amount
                  </div>
                  <p className="mt-2 text-base font-extrabold text-[#0a1535]">
                    {formatINR(amount)}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <PiggyBank size={14} className="text-emerald-700" />
                    Total Interest
                  </div>
                  <p className="mt-2 text-base font-extrabold text-emerald-800">
                    {formatINR(totalInterest)}
                  </p>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-slate-500">
                <Info size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                Illustrative estimates only. Actual EMI depends on the
                lender&apos;s terms, fees and applicable interest rate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EMI CALCULATOR */}
      <section
        id="emi-calculator"
        className="scroll-mt-6 px-4 py-10 sm:px-8 sm:py-14 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-7">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              EMI Calculator
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Calculate Your Loan EMI
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Adjust the loan amount, interest rate and tenure to see your
              estimated monthly payment instantly.
            </p>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            {/* INPUTS */}
            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6">
              {/* Loan amount */}
              <div className="border-b border-slate-100 pb-5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="loan-amount"
                    className="flex items-center gap-2 text-sm font-bold text-[#0a1535]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#0a2a4a]">
                      <IndianRupee size={17} />
                    </span>
                    Loan Amount
                  </label>
                  <span className="text-base font-extrabold text-[#0a1535] sm:text-lg">
                    {formatINR(amount)}
                  </span>
                </div>

                <input
                  id="loan-amount"
                  type="range"
                  min={50000}
                  max={5000000}
                  step={10000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="mt-5 h-2 w-full cursor-pointer accent-emerald-600"
                  aria-label="Loan amount"
                />

                <div className="mt-2 flex justify-between text-[11px] text-slate-500">
                  <span>₹50,000</span>
                  <span>₹50,00,000</span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="amount-number"
                    className="text-xs text-slate-500"
                  >
                    Enter amount
                  </label>
                  <div className="relative w-40">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                      ₹
                    </span>
                    <input
                      id="amount-number"
                      type="number"
                      min={50000}
                      max={5000000}
                      step={10000}
                      value={amount}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        if (e.target.value === "") {
                          setAmount(50000);
                        } else {
                          setAmount(Math.min(5000000, Math.max(50000, value)));
                        }
                      }}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-7 pr-2 text-sm font-semibold text-[#0a1535] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                </div>
              </div>

              {/* Interest rate */}
              <div className="border-b border-slate-100 py-5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="interest-rate"
                    className="flex items-center gap-2 text-sm font-bold text-[#0a1535]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Percent size={17} />
                    </span>
                    Interest Rate
                  </label>
                  <span className="text-base font-extrabold text-[#0a1535] sm:text-lg">
                    {rate.toFixed(2)}%{" "}
                    <span className="text-xs font-medium text-slate-500">
                      p.a.
                    </span>
                  </span>
                </div>

                <input
                  id="interest-rate"
                  type="range"
                  min={5}
                  max={30}
                  step={0.25}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="mt-5 h-2 w-full cursor-pointer accent-emerald-600"
                  aria-label="Annual interest rate"
                />

                <div className="mt-2 flex justify-between text-[11px] text-slate-500">
                  <span>5%</span>
                  <span>30%</span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="rate-number"
                    className="text-xs text-slate-500"
                  >
                    Enter rate
                  </label>
                  <div className="relative w-40">
                    <input
                      id="rate-number"
                      type="number"
                      min={5}
                      max={30}
                      step={0.25}
                      value={rate}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setRate(
                          Math.min(
                            30,
                            Math.max(5, Number.isFinite(value) ? value : 5),
                          ),
                        );
                      }}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-8 text-sm font-semibold text-[#0a1535] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                      %
                    </span>
                  </div>
                </div>
              </div>

              {/* Tenure */}
              <div className="pt-5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="loan-tenure"
                    className="flex items-center gap-2 text-sm font-bold text-[#0a1535]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#0a2a4a]">
                      <CalendarDays size={17} />
                    </span>
                    Loan Tenure
                  </label>
                  <span className="text-base font-extrabold text-[#0a1535] sm:text-lg">
                    {years} {years === 1 ? "Year" : "Years"}
                  </span>
                </div>

                <input
                  id="loan-tenure"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="mt-5 h-2 w-full cursor-pointer accent-emerald-600"
                  aria-label="Loan tenure in years"
                />

                <div className="mt-2 flex justify-between text-[11px] text-slate-500">
                  <span>1 Year</span>
                  <span>30 Years</span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="tenure-number"
                    className="text-xs text-slate-500"
                  >
                    Enter years
                  </label>
                  <div className="relative w-40">
                    <input
                      id="tenure-number"
                      type="number"
                      min={1}
                      max={30}
                      value={years}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setYears(Math.min(30, Math.max(1, value || 1)));
                      }}
                      className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-12 text-sm font-semibold text-[#0a1535] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                      Years
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={resetCalculator}
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              >
                <RotateCcw size={14} />
                Reset Calculator
              </button>
            </div>

            {/* RESULTS */}
            <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 via-white to-blue-50/70 p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Your estimated EMI
                  </p>
                  <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0a1535] sm:text-4xl">
                    {formatINR(emi)}
                    <span className="ml-1 text-sm font-semibold text-slate-500">
                      /month
                    </span>
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                  <Calculator size={22} />
                </div>
              </div>

              {/* PRINCIPAL VS INTEREST BAR */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">
                    Principal vs Interest
                  </span>
                  <span className="font-bold text-[#0a1535]">
                    {months} payments
                  </span>
                </div>

                <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-l-full bg-[#0a2a4a] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.max(0, principalPercent))}%`,
                    }}
                  />
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.max(0, interestPercent))}%`,
                    }}
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0a2a4a]" />
                    <div>
                      <p className="text-[11px] text-slate-500">Principal</p>
                      <p className="text-sm font-bold text-[#0a1535]">
                        {formatINR(amount)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <div>
                      <p className="text-[11px] text-slate-500">Interest</p>
                      <p className="text-sm font-bold text-emerald-800">
                        {formatINR(totalInterest)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/90 p-3.5">
                  <span className="text-xs text-slate-600">Loan Amount</span>
                  <span className="text-sm font-bold text-[#0a1535]">
                    {formatINR(amount)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/90 p-3.5">
                  <span className="text-xs text-slate-600">Total Interest</span>
                  <span className="text-sm font-bold text-emerald-800">
                    {formatINR(totalInterest)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#0a1535] p-4 text-white">
                  <span className="text-xs font-semibold text-blue-100">
                    Total Payment
                  </span>
                  <span className="text-base font-extrabold">
                    {formatINR(totalPayment)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-100 bg-white/80 p-3">
                <Info size={15} className="mt-0.5 shrink-0 text-emerald-700" />
                <p className="text-[11px] leading-5 text-slate-500">
                  This estimate assumes a fixed annual interest rate and monthly
                  repayments. Fees, insurance and lender-specific terms are not
                  included.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN TYPE CARDS */}
      <section
        id="loan-types"
        className="border-y border-slate-100 bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-14 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Choose Your Calculator
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Calculators for Your Needs
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Select a loan type to load example values into the EMI calculator
              above.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {loanOptions.map((option) => {
              const Icon = option.icon;
              const green = option.color === "green";

              return (
                <button
                  key={option.name}
                  type="button"
                  onClick={() => applyLoanOption(option)}
                  className={`group rounded-xl border p-4 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${
                    green
                      ? "border-emerald-100 bg-gradient-to-br from-emerald-50 to-white hover:shadow-emerald-900/5"
                      : "border-blue-100 bg-gradient-to-br from-blue-50 to-white hover:shadow-blue-900/5"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        green
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-blue-100 text-[#0a2a4a]"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <ArrowRight
                      size={18}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-600"
                    />
                  </div>

                  <h3 className="mt-4 text-base font-extrabold text-[#0a1535]">
                    {option.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {option.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3">
                    <div>
                      <p className="text-[11px] text-slate-500">
                        Example amount
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#0a1535]">
                        {formatINR(option.amount)}
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      {option.rate}% p.a.
                    </span>
                  </div>

                  <p className="mt-3 text-xs font-bold text-emerald-700">
                    Calculate EMI <span aria-hidden="true">→</span>
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Simple Process
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              How to Calculate Your EMI
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                n: "01",
                title: "Enter Loan Amount",
                desc: "Choose how much you want to borrow.",
              },
              {
                n: "02",
                title: "Set Rate & Tenure",
                desc: "Adjust the annual interest rate and repayment period.",
              },
              {
                n: "03",
                title: "Review Your EMI",
                desc: "Understand monthly payments and estimated interest.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5"
              >
                <span className="text-2xl font-black text-emerald-200">
                  {step.n}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0a1535]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-10 sm:px-8 sm:pb-14 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 px-5 py-9 text-center sm:px-10 sm:py-11">
          <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border-[24px] border-white/5" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <ShieldCheck size={23} />
            </div>

            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              Make Your Next Financial Move with Confidence
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100/80">
              Explore loan options and review lender terms before making your
              decision.
            </p>

            <Link
              href="/loans/personal"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
            >
              Explore Loan Options
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
