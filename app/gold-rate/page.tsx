"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Coins,
  Info,
  ShieldCheck,
  TrendingUp,
  Calculator,
  Gem,
  CircleHelp,
  Sparkles,
} from "lucide-react";

const SAMPLE_RATES = {
  karat24: 12500,
  karat22: 11460,
};

const SAMPLE_DATE = "26 October 2026";

const goldPurity = [
  {
    karat: "24K",
    purity: "99.9% purity",
    description: "Pure gold",
    color: "emerald",
    rate: SAMPLE_RATES.karat24,
  },
  {
    karat: "22K",
    purity: "91.6% purity",
    description: "Commonly used in jewellery",
    color: "blue",
    rate: SAMPLE_RATES.karat22,
  },
];

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function GoldRatePage() {
  const [grams, setGrams] = useState("10");
  const [selectedKarat, setSelectedKarat] = useState("22K");

  const rate =
    selectedKarat === "24K" ? SAMPLE_RATES.karat24 : SAMPLE_RATES.karat22;

  const gramAmount = Number(grams);
  const estimatedValue =
    Number.isFinite(gramAmount) && gramAmount > 0 ? rate * gramAmount : 0;

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-700">
      {/* HERO */}
      <section className="relative border-b border-slate-100 bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              <Gem size={14} />
              Gold Price Information
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0a1535] sm:text-4xl lg:text-5xl">
              Gold Rate
              <span className="block text-emerald-600">
                24K & 22K Gold Prices
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Explore gold prices per gram and per 10 grams, understand gold
              purity and estimate the value of your gold by weight.
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <Coins size={15} className="text-emerald-600" />
                24K Gold
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                <ShieldCheck size={15} className="text-emerald-600" />
                22K Gold
              </span>
            </div>
          </div>

          {/* PRICE SUMMARY */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-blue-950/5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Gold Rate Overview
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#0a1535]">
                  Indicative Sample Prices
                </h2>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Sparkles size={22} />
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
              <div className="flex items-start gap-2">
                <Info size={17} className="mt-0.5 shrink-0 text-amber-700" />
                <div>
                  <p className="text-xs font-bold text-amber-900">
                    Sample data — not live market rates
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-amber-800">
                    These example prices are for demonstration only. A live
                    gold-rate API is not connected.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {goldPurity.map((gold) => (
                <div
                  key={gold.karat}
                  className={`rounded-xl border p-3 ${
                    gold.color === "emerald"
                      ? "border-emerald-100 bg-emerald-50/70"
                      : "border-blue-100 bg-blue-50/70"
                  }`}
                >
                  <p className="text-xs font-bold text-[#0a1535]">
                    {gold.karat} Gold
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-[#0a1535]">
                    {formatINR(gold.rate)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Per gram · Sample
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <CalendarDays size={15} className="text-emerald-600" />
              <span>
                Example date: <strong>{SAMPLE_DATE}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* GOLD RATE CARDS */}
      <section className="px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Gold Prices
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Gold Rate Per Gram
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Demonstration prices for understanding the page layout.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {goldPurity.map((gold) => (
              <article
                key={gold.karat}
                className={`rounded-xl border p-5 transition hover:-translate-y-1 hover:shadow-md ${
                  gold.color === "emerald"
                    ? "border-emerald-100 bg-gradient-to-br from-emerald-50 to-white"
                    : "border-blue-100 bg-gradient-to-br from-blue-50 to-white"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        gold.color === "emerald"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-blue-100 text-[#0a2a4a]"
                      }`}
                    >
                      {gold.purity}
                    </span>
                    <h3 className="mt-3 text-xl font-extrabold text-[#0a1535]">
                      {gold.karat} Gold
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {gold.description}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      gold.color === "emerald"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-blue-100 text-[#0a2a4a]"
                    }`}
                  >
                    <Coins size={24} />
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200/70 pt-4">
                  <p className="text-xs text-slate-500">Sample rate per gram</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#0a1535]">
                    {formatINR(gold.rate)}
                  </p>

                  <div className="mt-3 flex items-center justify-between rounded-lg bg-white/80 p-3">
                    <span className="text-xs text-slate-500">Per 10 grams</span>
                    <span className="text-sm font-bold text-emerald-700">
                      {formatINR(gold.rate * 10)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-[11px] leading-5 text-slate-500">
            The prices above are fictional demonstration values, not verified
            market quotations. Actual prices vary by location, market
            conditions, taxes and applicable charges.
          </p>
        </div>
      </section>

      {/* GOLD VALUE CALCULATOR */}
      <section className="border-y border-slate-100 bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Quick Calculator
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Estimate Your Gold Value
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Select a gold purity and enter the weight to estimate its value
              using the sample rates shown on this page.
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-white p-4">
              <Calculator
                size={20}
                className="mt-0.5 shrink-0 text-emerald-700"
              />
              <p className="text-xs leading-6 text-slate-600">
                This is a simple weight-based estimate. Jewellery making
                charges, GST, wastage, purity testing and buyback deductions are
                not included.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <label className="text-xs font-bold text-[#0a1535]">
              Select gold purity
            </label>

            <div className="mt-2 grid grid-cols-2 gap-3">
              {["22K", "24K"].map((karat) => (
                <button
                  key={karat}
                  type="button"
                  onClick={() => setSelectedKarat(karat)}
                  className={`rounded-lg border px-4 py-3 text-sm font-bold transition ${
                    selectedKarat === karat
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                  }`}
                >
                  {karat} Gold
                </button>
              ))}
            </div>

            <label
              htmlFor="gold-weight"
              className="mt-5 block text-xs font-bold text-[#0a1535]"
            >
              Gold weight (grams)
            </label>
            <input
              id="gold-weight"
              type="number"
              min="0.1"
              max="100000"
              step="0.1"
              value={grams}
              onChange={(event) => setGrams(event.target.value)}
              placeholder="Enter weight in grams"
              className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-[#0a1535] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />

            <div className="mt-5 rounded-xl bg-gradient-to-r from-[#0a1535] to-emerald-800 p-4 text-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-blue-100">
                    Estimated value · Sample rate
                  </p>
                  <p className="mt-2 text-2xl font-extrabold">
                    {estimatedValue > 0 && Number.isFinite(estimatedValue)
                      ? formatINR(estimatedValue)
                      : "₹0"}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-emerald-300">
                  <TrendingUp size={21} />
                </div>
              </div>

              <div className="mt-3 border-t border-white/15 pt-3 text-xs text-blue-100">
                {selectedKarat} sample rate: {formatINR(rate)} per gram
              </div>
            </div>

            <p className="mt-3 text-[10px] leading-5 text-slate-500">
              Sample calculation only. Not a live quote or a guaranteed
              buying/selling price.
            </p>
          </div>
        </div>
      </section>

      {/* GOLD PRICE INFORMATION */}
      <section className="px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-600">
              Know Your Gold
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              What Affects Gold Prices?
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0a2a4a]">
                <TrendingUp size={21} />
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#0a1535]">
                International Market
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Global gold prices, investor demand and economic conditions can
                influence domestic rates.
              </p>
            </article>

            <article className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-700">
                <Coins size={21} />
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#0a1535]">
                Purity of Gold
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                24K gold has higher purity than 22K gold. Jewellery often uses
                alloys to improve durability.
              </p>
            </article>

            <article className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#0a2a4a]">
                <Info size={21} />
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#0a1535]">
                Taxes and Other Charges
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">
                Final jewellery prices may include taxes, making charges and
                other costs in addition to the gold value.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/70 px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-extrabold text-[#0a1535] sm:text-3xl">
              Gold Rate FAQs
            </h2>
          </div>

          <div className="space-y-3">
            <details className="group rounded-xl border border-slate-100 bg-white p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                What is the difference between 22K and 24K gold?
                <CircleHelp size={17} className="shrink-0 text-emerald-700" />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                24K gold is approximately 99.9% pure, while 22K gold is
                approximately 91.6% pure. 22K gold is commonly used for
                jewellery because it is harder than pure gold.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-100 bg-white p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                Are the prices on this page live?
                <CircleHelp size={17} className="shrink-0 text-emerald-700" />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                No. The displayed rates are illustrative sample values. This
                page does not currently connect to a live market data API.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-100 bg-white p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0a1535]">
                Does the calculator show the final jewellery price?
                <CircleHelp size={17} className="shrink-0 text-emerald-700" />
              </summary>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                No. It estimates the metal value from weight and sample rate.
                The final price may include taxes, making charges and other
                applicable costs.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 p-5 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              BheemLoan
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
              Planning Your Finances?
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100/80">
              Explore loan information and use our EMI calculator to estimate
              repayments before making a financial decision.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/loans/gold"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-3 text-sm font-extrabold text-[#062b2a] transition hover:bg-emerald-300"
            >
              Explore Gold Loans
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/calculators"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/15"
            >
              <Calculator size={16} />
              EMI Calculator
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 px-4 py-4 text-center text-[11px] leading-5 text-slate-500">
        Gold prices shown on this page are sample data for demonstration only.
        Verify current rates with a trusted jeweller or market data provider
        before making a purchase or sale.
      </footer>
    </main>
  );
}
