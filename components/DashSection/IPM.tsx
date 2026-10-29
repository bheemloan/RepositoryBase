
"use client";

import { useEffect, useState } from "react";
import CountUp from "react-countup";

const heroStats = [
  {
    end: 10,
    suffix: " Min",
    l: "Quick Application",
  },
  {
    end: 50,
    suffix: "+",
    l: "Lending Partners",
  },
  {
    end: 100,
    suffix: "%",
    l: "Digital Process",
  },
];

const slides = [
  {
    image: "/images/loan-banner-1.jpg",
    alt: "Apply for a personal loan online",
  },
  {
    image: "/images/loan-banner-2.jpg",
    alt: "Explore flexible loan options",
  },
  {
    image: "/images/loan-banner-3.jpg",
    alt: "Simple digital loan application",
  },
];

export const InstantApproval = (props: {}) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div>
      <section className="bg-gradient-to-b from-[#e8f0fe] via-[#f4fbf8] to-white pt-6 pb-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-3 order-1">
            <span className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-3 py-1 rounded-full">
              ⚡ Instant Approval in 10 Minutes
            </span>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0a1535] leading-snug">
              Apply Loans Online with{" "}
              <span className="text-emerald-600">
                Instant Approval
              </span>{" "}
              &amp; Free Credit Score
            </h1>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Home, Personal, Business, Car, or Gold Loan — BheemLoan
              offers competitive rates, flexible tenures, and a
              convenient digital application process.
            </p>

            <ul className="space-y-1.5 pt-1">
              {[
                "Curated options from multiple lenders",
                "Eligibility insights that work for you",
                "Zero confusion, zero hassle",
                "Simple steps that make borrowing effortless",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                >
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] font-bold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  window.location.href = "/loans/personal";
                }}
                className="bg-[#0a1535] hover:bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md transition-colors"
              >
                Apply Now →
              </button>

              <button
                type="button"
                onClick={() => {
                  window.location.href = "/eligibility";
                }}
                className="bg-white hover:bg-emerald-50 text-[#0a1535] text-sm font-semibold px-5 py-2.5 rounded-lg border border-emerald-200 transition-colors"
              >
                Check Eligibility
              </button>
            </div>

            {/* ANIMATED STATS */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              {heroStats.map((s, i) => (
                <div key={i}>
                  <p className="text-sm lg:text-base font-bold text-[#0a1535]">
                    <CountUp
                      end={s.end}
                      suffix={s.suffix}
                      duration={2}
                    />
                  </p>

                  <p className="text-[10px] sm:text-xs text-slate-500">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="relative overflow-hidden rounded-2xl order-2 shadow-lg border border-emerald-100">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${current * 100}%)`,
              }}
            >
              {slides.map((slide, i) => (
                <img
                  key={i}
                  src={slide.image}
                  alt={slide.alt}
                  className="flex-shrink-0 w-full h-[180px] sm:h-[220px] lg:h-[280px] object-cover"
                />
              ))}
            </div>

            {/* SLIDER INDICATORS */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={current === i ? "true" : undefined}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    current === i
                      ? "w-5 bg-emerald-400"
                      : "w-1.5 bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InstantApproval;
