export const InstantApproval = (props: {}) => {
  return (
    <div>
      <section className="bg-gradient-to-b from-[#e8f0fe] to-white pt-6 pb-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-3 order-1">
            <span className="inline-block bg-blue-100 text-blue-700 text-[11px] font-semibold px-3 py-1 rounded-full">
              ⚡ Instant Approval in 10 Minutes
            </span>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0a1535] leading-snug">
              Apply Loans Online with{" "}
              <span className="text-blue-600">Instant Approval</span> & Free
              Credit Score
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Home, Personal, Business, Car, or Gold Loan — BheemLoan offers
              competitive rates, flexible tenures, and a 100% digital process.
              Trusted by millions across India.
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
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-[9px] font-bold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md transition hover:scale-105">
                Apply Now →
              </button>
              <button className="bg-white hover:bg-slate-50 text-[#0a1535] text-sm font-semibold px-5 py-2.5 rounded-lg border border-slate-300 transition">
                Check Eligibility
              </button>
            </div>

            {/* ✅ ANIMATED STATS */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              {heroStats.map((s, i) => (
                <div key={i}>
                  <p className="text-sm lg:text-base font-bold text-[#0a1535]">
                    <CountUp
                      end={s.end}
                      prefix={s.prefix}
                      suffix={s.suffix}
                      decimals={s.decimals}
                      duration={2000}
                    />
                  </p>
                  <p className="text-[10px] text-slate-500">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden order-2">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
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
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${current === i ? "w-5 bg-white" : "w-1.5 bg-white/60"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
