"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useOtpModal } from "@/context/OtpModalContext";

const creditCards = [
  {
    bank: "HDFC Bank",
    name: "Millennia Credit Card",
    type: "Cashback Card",
    fee: "₹1,000",
    cashback: "Up to 5%",
    rewards: "Cashback on shopping",
    color: "from-blue-950 via-blue-800 to-blue-500",
    logo: "HDFC",
    tag: "Popular",
  },
  {
    bank: "SBI Card",
    name: "SimplyCLICK Credit Card",
    type: "Shopping Card",
    fee: "₹499",
    cashback: "Up to 10X",
    rewards: "Online shopping rewards",
    color: "from-indigo-950 via-indigo-800 to-blue-500",
    logo: "SBI",
    tag: "Online Shopping",
  },
  {
    bank: "Axis Bank",
    name: "ACE Credit Card",
    type: "Cashback Card",
    fee: "₹499",
    cashback: "Up to 5%",
    rewards: "Utility bill cashback",
    color: "from-slate-950 via-slate-800 to-emerald-600",
    logo: "AXIS",
    tag: "Best Cashback",
  },
  {
    bank: "ICICI Bank",
    name: "Amazon Pay Credit Card",
    type: "Shopping Card",
    fee: "Lifetime Free*",
    cashback: "Up to 5%",
    rewards: "Amazon shopping benefits",
    color: "from-orange-950 via-orange-800 to-orange-500",
    logo: "ICICI",
    tag: "Lifetime Free*",
  },
];

const benefits = [
  {
    icon: "💰",
    title: "Cashback Offers",
    desc: "Earn cashback on eligible purchases and everyday spending.",
  },
  {
    icon: "🎁",
    title: "Reward Points",
    desc: "Collect reward points on eligible transactions.",
  },
  {
    icon: "✈️",
    title: "Travel Benefits",
    desc: "Explore travel privileges and selected airport lounge benefits.",
  },
  {
    icon: "🛍️",
    title: "Shopping Offers",
    desc: "Get access to exclusive shopping deals and discounts.",
  },
];

const faqs = [
  {
    q: "What is a credit card?",
    a: "A credit card lets you make purchases using a credit limit provided by the issuing bank. You repay the amount according to your monthly statement.",
  },
  {
    q: "What is the minimum salary required?",
    a: "Income requirements vary by bank and card. Some issuers also consider self-employed applicants and other eligibility factors.",
  },
  {
    q: "Does applying for a credit card affect my CIBIL score?",
    a: "A formal application may result in a hard enquiry on your credit report. Multiple applications in a short period can affect your score.",
  },
  {
    q: "Can I apply for a credit card online?",
    a: "Yes. You can explore available cards and proceed to the issuing bank's official application process.",
  },
  {
    q: "Are credit cards lifetime free?",
    a: "Some cards have no joining or annual fee, while others charge fees. Always check the issuer's latest fee schedule and conditions.",
  },
];

export default function CreditCardPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const { openOtpModal } = useOtpModal();

  // AUTHENTICATION CHECK
  useEffect(() => {
    const checkAuthentication = () => {
      const phone = Cookies.get("phone");
      const token = Cookies.get("token");

      if (!phone || !token) {
        openOtpModal();
      }
    };

    checkAuthentication();

    // Recheck after OTP modal updates authentication.
    window.addEventListener("auth-change", checkAuthentication);

    return () => {
      window.removeEventListener("auth-change", checkAuthentication);
    };
  }, [openOtpModal]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/60">
      {/* ANIMATED BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-emerald-300/25 blur-[100px] animate-float" />
        <div className="absolute -right-20 top-[35%] h-80 w-80 rounded-full bg-blue-300/20 blur-[110px] animate-float-delay" />
        <div className="absolute bottom-0 left-[35%] h-72 w-72 rounded-full bg-emerald-200/30 blur-[100px] animate-float" />
      </div>

      <div className="relative z-10">
        {/* HERO SECTION */}
        <section className="px-4 pb-14 pt-16 sm:px-8 lg:px-16 lg:pt-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Smart Credit Card Solutions
              </span>

              <h1 className="mt-6 text-4xl font-black leading-tight text-[#0a1535] sm:text-5xl lg:text-6xl">
                Find Your Perfect
                <span className="block bg-gradient-to-r from-emerald-500 to-[#0a1535] bg-clip-text text-transparent">
                  Credit Card
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Explore credit cards from leading banks, compare rewards,
                cashback, annual fees and benefits. Choose a card that matches
                your spending habits.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#credit-cards"
                  className="rounded-xl bg-gradient-to-r from-[#0a1535] to-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1"
                >
                  Explore Credit Cards →
                </a>

                <a
                  href="#eligibility"
                  className="rounded-xl border border-emerald-200 bg-white px-7 py-3.5 text-sm font-bold text-[#0a1535] transition hover:border-emerald-500 hover:bg-emerald-50"
                >
                  Check Eligibility
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-7">
                <div>
                  <h3 className="text-2xl font-black text-[#0a1535]">Easy</h3>
                  <p className="text-xs text-slate-500">Card Comparison</p>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#0a1535]">
                    Multiple
                  </h3>
                  <p className="text-xs text-slate-500">Card Categories</p>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#0a1535]">Online</h3>
                  <p className="text-xs text-slate-500">Application Process</p>
                </div>
              </div>
            </div>

            {/* CREDIT CARD VISUAL */}
            <div className="relative mx-auto w-full max-w-lg [perspective:1200px]">
              <div className="absolute inset-5 rounded-full bg-emerald-300/30 blur-[90px]" />

              <div className="relative rotate-[-5deg] rounded-[28px] border border-white/20 bg-gradient-to-br from-[#07142f] via-[#12385a] to-emerald-600 p-7 text-white shadow-[0_30px_70px_rgba(10,21,53,0.3)] transition duration-500 hover:rotate-0 sm:p-10">
                <div className="absolute right-0 top-0 h-48 w-48 rounded-full border-[25px] border-white/5" />

                <div className="relative flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black">
                      Bheem<span className="text-emerald-300">Loan</span>
                    </h2>
                    <p className="mt-1 text-[9px] tracking-[0.3em] text-white/60">
                      CREDIT CARD DISCOVERY
                    </p>
                  </div>
                  <span className="text-3xl font-black italic">VISA</span>
                </div>

                <div className="relative my-12 flex h-12 w-16 items-center justify-center rounded-lg border border-white/30 bg-gradient-to-br from-yellow-200 to-yellow-500">
                  <div className="grid h-8 w-10 grid-cols-2 gap-[2px]">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <span
                        key={i}
                        className="rounded-sm border border-yellow-800/40"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative flex items-end justify-between">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.25em] text-white/50">
                      Your Financial Partner
                    </p>
                    <p className="mt-2 text-lg font-bold tracking-widest">
                      SMART SPENDING
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-emerald-300">BL</p>
                    <p className="text-[9px] tracking-widest text-white/50">
                      BENEFITS AHEAD
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 rounded-2xl border border-emerald-100 bg-white p-4 shadow-xl sm:-left-8">
                <p className="text-xs font-bold text-[#0a1535]">
                  Compare & Choose
                </p>
                <p className="mt-1 text-[10px] text-emerald-600">
                  Find suitable card offers
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="px-4 py-14 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
                Why Credit Cards?
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0a1535]">
                Make Every Spend More Rewarding
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-emerald-100 bg-white/85 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-3xl">{benefit.icon}</span>
                  <h3 className="mt-4 font-bold text-[#0a1535]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREDIT CARDS */}
        <section id="credit-cards" className="px-4 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
                Explore Cards
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0a1535]">
                Popular Credit Cards
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Compare popular cards and explore their features.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {creditCards.map((card) => (
                <div
                  key={card.name}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className={`relative h-44 overflow-hidden bg-gradient-to-br ${card.color} p-5 text-white`}
                  >
                    <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full border-[20px] border-white/10" />
                    <div className="relative flex justify-between">
                      <div>
                        <p className="text-lg font-black">{card.logo}</p>
                        <p className="text-[9px] tracking-widest text-white/60">
                          BANKING
                        </p>
                      </div>
                      <span className="rounded-full bg-white/20 px-3 py-1 text-[9px] font-bold backdrop-blur">
                        {card.tag}
                      </span>
                    </div>

                    <div className="relative mt-9">
                      <div className="mb-3 h-7 w-10 rounded-md border border-white/40 bg-gradient-to-br from-yellow-200 to-yellow-500" />
                      <p className="text-sm font-bold tracking-widest">
                        {card.name}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                      {card.type}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0a1535]">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{card.bank}</p>

                    <div className="my-5 space-y-3 border-y border-slate-100 py-4">
                      <div className="flex justify-between gap-2 text-xs">
                        <span className="text-slate-500">
                          Joining / Annual Fee
                        </span>
                        <span className="font-bold text-[#0a1535]">
                          {card.fee}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 text-xs">
                        <span className="text-slate-500">
                          Reward / Cashback
                        </span>
                        <span className="font-bold text-emerald-600">
                          {card.cashback}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {card.rewards}
                      </div>
                    </div>

                    <a
                      href="#eligibility"
                      className="block rounded-xl bg-gradient-to-r from-[#0a1535] to-emerald-600 py-3 text-center text-xs font-bold text-white transition hover:shadow-lg"
                    >
                      View Details & Apply →
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[10px] leading-5 text-slate-400">
              *Card details are illustrative sample data. Verify current fees,
              benefits and availability with the respective issuer.
            </p>
          </div>
        </section>

        {/* ELIGIBILITY */}
        <section id="eligibility" className="px-4 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[30px] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-blue-50 p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
                Check Before Applying
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#0a1535]">
                Credit Card Eligibility Criteria
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Banks evaluate several factors before approving a credit card.
                The exact requirements depend on the card and issuing bank.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Age requirements as specified by the issuer",
                  "Regular income or eligible financial profile",
                  "Valid PAN and identity documents",
                  "Credit history and repayment behaviour",
                  "Bank-specific eligibility conditions",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
                      ✓
                    </span>
                    <p className="text-sm text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-3xl border border-white bg-white/80 p-7 shadow-sm">
              <div className="text-4xl">💳</div>
              <h3 className="mt-4 text-2xl font-black text-[#0a1535]">
                Ready to Explore?
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Compare available credit cards and review the official
                eligibility criteria before submitting an application.
              </p>
              <a
                href="#credit-cards"
                className="mt-6 rounded-xl bg-gradient-to-r from-[#0a1535] to-emerald-600 px-6 py-3.5 text-center text-sm font-bold text-white"
              >
                Explore Cards Now →
              </a>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="px-4 py-14 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
                Simple Process
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0a1535]">
                How to Apply for a Credit Card?
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "01",
                  "Explore Cards",
                  "Browse and compare available credit cards.",
                ],
                [
                  "02",
                  "Check Eligibility",
                  "Review the issuer's eligibility criteria.",
                ],
                [
                  "03",
                  "Apply Online",
                  "Continue to the bank's official application.",
                ],
                [
                  "04",
                  "Bank Verification",
                  "The issuer reviews your application.",
                ],
              ].map(([number, title, desc]) => (
                <div
                  key={number}
                  className="rounded-2xl border border-emerald-100 bg-white/85 p-6 shadow-sm"
                >
                  <span className="text-3xl font-black text-emerald-500/40">
                    {number}
                  </span>
                  <h3 className="mt-3 font-bold text-[#0a1535]">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
                FAQs
              </p>
              <h2 className="mt-2 text-3xl font-black text-[#0a1535]">
                Credit Card Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-emerald-100 bg-white/90 shadow-sm"
                >
                  <button
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="text-sm font-bold text-[#0a1535]">
                      {faq.q}
                    </span>
                    <span className="text-xl font-bold text-emerald-600">
                      {activeFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {activeFaq === index && (
                    <div className="border-t border-slate-100 px-5 py-4 text-xs leading-6 text-slate-500">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-r from-[#0a1535] via-[#12385a] to-emerald-700 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-black sm:text-4xl">
              Find a Card That Works for You
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
              Explore card features, compare benefits and make an informed
              choice with BheemLoan.
            </p>
            <a
              href="#credit-cards"
              className="mt-7 inline-flex rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-[#0a1535] transition hover:-translate-y-1"
            >
              Compare Credit Cards →
            </a>
          </div>
        </section>
      </div>

      {/* ANIMATION */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(25px, -30px);
          }
        }

        @keyframes floatDelay {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-30px, 25px);
          }
        }

        .animate-float {
          animation: float 9s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: floatDelay 11s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float,
          .animate-float-delay {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
