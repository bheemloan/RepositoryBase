import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-sky-50 font-sans text-slate-800">
      {/* Breadcrumb & Header Section */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 border-b border-emerald-200 pb-3 mb-6">
          About Us
        </h1>

        <div className="space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
          <p>
            <span className="font-bold text-[#083b32]">BheemLoan</span> is a
            Digital Fintech Marketplace facilitating loan services for all
            eligible age groups. We make way for quick loan approvals and are
            recognised with one of the highest approval rates in the industry!
          </p>
          <p>
            We work with a vision to break financial barriers and to make loans
            easily accessible to all. Our instant loan app provides borrowers
            easy access to loans for their financial needs from our enlisted
            verified lenders.
          </p>
        </div>
      </section>

      {/* Our Mission & Services */}
      <section className="max-w-6xl mx-auto px-6 py-6 space-y-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
            Our Mission
          </h2>
          <p className="text-sm md:text-base italic text-emerald-950 bg-emerald-100/70 border-l-4 border-[#044238] p-5 rounded-r-xl shadow-sm">
            &ldquo;Facilitate swift and hassle-free loan approvals, empowering
            individuals and businesses to achieve their financial goals; one
            approval at a time.&rdquo;
          </p>
        </div>

        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
            Our Services In Line (What We Do!)
          </h2>
          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            BheemLoan is a Digital Fintech Marketplace. Our range of loan
            services caters to various financial purposes, such as medical
            expenses, education, travel, debt consolidation, or starting/growing
            a business.
          </p>
        </div>
      </section>

      {/* Promotional Callout Banner (GRADIENT CARD) */}
      <div className="max-w-6xl mx-auto px-6 my-8">
        <div className="bg-gradient-to-r from-[#06152e] via-[#082238] to-[#044238] text-white p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-emerald-500/20">
          <div>
            <h3 className="text-xl md:text-2xl font-bold">
              Get Instant Loan Online Up to{" "}
              <span className="text-emerald-300">₹50 Lakhs</span>
            </h3>
            <p className="text-xs md:text-sm text-emerald-100 mt-2 flex flex-wrap gap-4 font-medium">
              <span className="text-emerald-300">✔ 100% Digital</span>
              <span className="text-emerald-300">✔ Fast Approval</span>
              <span className="text-emerald-300">✔ Flexible</span>
            </p>
          </div>
          <Link
            href="/personal-loan"
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-7 py-3 rounded-xl text-sm transition-all shadow-md active:scale-95"
          >
            Apply Now
          </Link>
        </div>
      </div>

      {/* Key Numbers / Stats Section (LIGHT CARDS) */}
      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          {[
            { label: "In the market", val: "since 2019" },
            { label: "Daily Active Users", val: "2 Million+" },
            { label: "Daily Applications", val: "17M+ Growing" },
            { label: "Loan Approvals", val: "1 Billion Soft" },
            { label: "Approval Rate", val: "80% Rate", colSpan: true },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl bg-white/80 backdrop-blur border border-emerald-100 shadow-sm ${
                item.colSpan ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className="text-lg md:text-xl font-bold text-[#06152e] mt-1">
                {item.val}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Cards (LIGHT CARDS WITH GRADIENT HOVER & ACCENT) */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {[
            {
              title: "Instant Cash Loan",
              desc: "Access up to ₹15 Lakh in a flash to meet your needs.",
            },
            {
              title: "Affordable Interest",
              desc: "Enjoy pocket-friendly interest rates starting at 11.99% p.a.",
            },
            {
              title: "High Approval Rate",
              desc: "Streamlined process ensuring rapid approval rates.",
            },
            {
              title: "Flexible Repayment",
              desc: "Plans designed to align seamlessly with your capabilities.",
            },
            {
              title: "Safe and Secure",
              desc: "Your financial data is treated with utmost confidentiality.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white/80 backdrop-blur rounded-xl p-4 text-center space-y-2 border border-emerald-100 shadow-sm hover:border-[#044238] transition-all hover:shadow-md"
            >
              <h4 className="font-bold text-sm text-[#06152e]">
                {feature.title}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* App Download Banner (GRADIENT CARD) */}
      <section className="max-w-6xl mx-auto px-6 my-10">
        <div className="bg-gradient-to-r from-[#06152e] via-[#082238] to-[#044238] text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-emerald-500/20">
          <div className="space-y-3 z-10">
            <h2 className="text-2xl md:text-3xl font-bold">
              Download the BheemLoan App Now!
            </h2>
            <p className="text-xs md:text-sm text-emerald-100">
              One solution to each of your financial needs at your fingertip.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="https://play.google.com/store/apps/details?id=com.keshvacredit.loan&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-emerald-500 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-400 transition-colors"
              >
                Google Play
              </a>
              <button className="bg-emerald-500 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-400 transition-colors">
                App Store
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 z-10">
            <img
              src="https://images.unsplash.com/photo-1556742049-0a670f4a4591?w=400&auto=format&fit=crop&q=80"
              alt="BheemLoan App"
              className="w-48 h-32 object-cover rounded-xl border border-white/20 shadow-lg hidden sm:block"
            />

            <div className="bg-white text-slate-900 p-3 rounded-xl text-center shadow-md">
              <p className="text-xs font-bold mb-1">Scan to Download</p>
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://BheemLoan.com"
                alt="QR Code"
                className="w-24 h-24 mx-auto rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section (LIGHT CARDS) */}
      <section className="max-w-6xl mx-auto px-6 pb-16 space-y-3">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
          Frequently Asked Questions
        </h2>
        {[
          "What is the maximum & minimum loan limit on BheemLoan?",
          "What is the most user-friendly instant loan app in India?",
          "Are instant loan apps safe?",
          "What is the eligibility to apply for a loan on BheemLoan?",
        ].map((faq, index) => (
          <details
            key={index}
            className="bg-white/80 backdrop-blur rounded-xl p-4 group cursor-pointer border border-emerald-100 shadow-sm hover:border-emerald-300 transition-all"
          >
            <summary className="text-sm md:text-base font-semibold flex justify-between items-center text-slate-800">
              {faq}
              <span className="text-[#044238] group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>
            <p className="text-xs md:text-sm text-slate-600 mt-3 pt-3 border-t border-emerald-100 leading-relaxed">
              BheemLoan offers flexible limits from ₹10,000 up to ₹50 Lakhs
              depending on eligibility, income, and credit score with 100%
              digital verification.
            </p>
          </details>
        ))}
      </section>
    </main>
  );
}
