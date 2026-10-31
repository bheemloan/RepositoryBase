"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import { AppDownloadPopup } from "./AppDownloadPopup";
import { CalculatorModal, CalculatorType } from "./CalculatorModal";
import { FinancialSolutions } from "./FinancialSolutions";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import animationData from "../public/animations/loan-animation.json";
import { useModal } from "@/context/ModalContext";
import Cookies from "js-cookie";
import { getUserData } from "../components/ApiService/userApiServices";
import { useOtpModal } from "@/context/OtpModalContext";
import { useRouter } from "next/navigation";
/* ============ COUNT UP COMPONENT ============ */
const CountUp = ({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let rafId: number;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);

      if (progress < 2) {
        rafId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, end, duration]);

  const formatted = count.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const DashBoard = (props: {}) => {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const { openOtpModal } = useOtpModal();
  const handleApplyNow = async () => {
    const phone = Cookies.get("phone");
    const token = Cookies.get("token");

    if (!phone || !token) {
      openOtpModal();
      return;
    }

    try {
      const data = await getUserData(phone);
      if (data) {
        setUserData(data);
        router.push("/personal-loan");
      } else {
        openModal();
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error);
      openModal();
    }
  };
  const { openModal } = useModal();
  const slides = useMemo(
    () => [
      {
        image: "/images/img1.png",
        alt: "Personal Loan",
      },
      {
        image: "/images/img1.png",
        alt: "Instant Loan Approval",
      },
      {
        image: "/images/img1.png",
        alt: "Business Loan",
      },
      {
        image: "/images/img1.png",
        alt: "Easy Online Loans",
      },
    ],
    [],
  );
  const [current, setCurrent] = useState(0);

  // ✅ Calculator modal state — DashBoard ke andar
  const [calcType, setCalcType] = useState<CalculatorType>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  /* ============ DATA ============ */
  const heroStats = [
    { end: 500, prefix: "₹", suffix: "Cr+", l: "Disbursed", decimals: 0 },
    { end: 50, prefix: "", suffix: "K+", l: "Customers", decimals: 0 },
    { end: 10, prefix: "", suffix: " Min", l: "Approval", decimals: 0 },
  ];

  const steps = [
    {
      num: "01",
      title: "Personal Details",
      desc: "Fill the basic personal details required for applying for loans",
    },
    {
      num: "02",
      title: "Verify PAN Details",
      desc: "Enter your PAN to securely fetch your credit report.",
    },
    {
      num: "03",
      title: "Employment Details",
      desc: "Share your employment information to help us assess your eligibility.",
    },
    {
      num: "04",
      title: "Submit Application",
      desc: "Review your details and submit your loan application for processing",
    },
  ];

  const partners = [
    { name: "MoneyView", logo: "https://picsum.photos/seed/moneyview/200/100" },
    { name: "Zype", logo: "https://picsum.photos/seed/zype/200/100" },
    {
      name: "DigiCredit",
      logo: "https://picsum.photos/seed/digicredit/200/100",
    },
    { name: "JetFund", logo: "https://picsum.photos/seed/jetfund/200/100" },
    { name: "Byuddy Loan", logo: "https://picsum.photos/seed/byuddy/200/100" },
    { name: "KreditBee", logo: "https://picsum.photos/seed/kreditbee/200/100" },
    { name: "LazyPay", logo: "https://picsum.photos/seed/lazypay/200/100" },
    { name: "Navi", logo: "https://picsum.photos/seed/navi/200/100" },
    { name: "Fibe", logo: "https://picsum.photos/seed/fibe/200/100" },
    { name: "PaySense", logo: "https://picsum.photos/seed/paysense/200/100" },
    {
      name: "Indiabulls",
      logo: "https://picsum.photos/seed/indiabulls/200/100",
    },
    { name: "Bajaj Finserv", logo: "https://picsum.photos/seed/bajaj/200/100" },
  ];

  const loanTypes = [
    { icon: "🧑‍💼", name: "Personal Loan", rate: "10.5%", amount: "₹50K - ₹50L" },
    { icon: "🏠", name: "Home Loan", rate: "8.5%", amount: "Up to ₹5 Cr" },
    { icon: "💼", name: "Business Loan", rate: "11.0%", amount: "Up to ₹1 Cr" },
    { icon: "🎓", name: "Education Loan", rate: "9.5%", amount: "Up to ₹75 L" },
  ];

  const creditCards = [
    {
      name: "Cashback Card",
      bank: "HDFC Bank",
      tag: "5% Cashback",
      img: "https://picsum.photos/seed/cc1/400/250",
    },
    {
      name: "Rewards Plus",
      bank: "ICICI Bank",
      tag: "10X Rewards",
      img: "https://picsum.photos/seed/cc2/400/250",
    },
    {
      name: "Travel Elite",
      bank: "Axis Bank",
      tag: "Free Lounge",
      img: "https://picsum.photos/seed/cc3/400/250",
    },
  ];

  // ✅ calculators array with key
  const calculators = [
    {
      key: "emi" as CalculatorType,
      icon: "💰",
      name: "EMI Calculator",
      desc: "Calculate your monthly loan EMI instantly",
    },
    {
      key: "sip" as CalculatorType,
      icon: "📈",
      name: "SIP Calculator",
      desc: "Plan your mutual fund investments smartly",
    },
    {
      key: "fd" as CalculatorType,
      icon: "🏦",
      name: "FD/RD Calculator",
      desc: "See returns on fixed & recurring deposits",
    },
    {
      key: "tax" as CalculatorType,
      icon: "📊",
      name: "Tax Calculator",
      desc: "Estimate your income tax liability easily",
    },
  ];

  const investments = [
    {
      icon: "📈",
      title: "Mutual Funds",
      desc: "SIP & lumpsum plans across top AMCs",
    },
    { icon: "📉", title: "Stocks", desc: "Direct equity & trading accounts" },
    { icon: "🥇", title: "Gold", desc: "Digital gold & sovereign gold bonds" },
    {
      icon: "🏦",
      title: "Fixed Deposits",
      desc: "High-yield FD plans from banks",
    },
  ];

  const insurances = [
    {
      icon: "❤️",
      title: "Health Insurance",
      desc: "Cashless hospitalization across 10K+ hospitals",
    },
    {
      icon: "🛡️",
      title: "Life Insurance",
      desc: "Secure your family's financial future",
    },
    {
      icon: "📋",
      title: "Term Insurance",
      desc: "High cover at affordable premiums",
    },
    {
      icon: "🚗",
      title: "Vehicle Insurance",
      desc: "Comprehensive car & bike coverage",
    },
  ];

  const testimonials = [
    {
      name: "Rahul Mehta",
      city: "Bengaluru",
      img: "https://i.pravatar.cc/100?img=12",
      text: "The app experience was smooth and easy to understand. Got my loan in 15 minutes!",
    },
    {
      name: "Aman Verma",
      city: "Bengaluru",
      img: "https://i.pravatar.cc/100?img=33",
      text: "Simple interface and decent offers shown. Highly recommended for first-timers.",
    },
    {
      name: "Suresh Patil",
      city: "Pune",
      img: "https://i.pravatar.cc/100?img=45",
      text: "I liked how clearly the loan details were shown. No hidden charges at all.",
    },
  ];

  const blogs = [
    {
      img: "https://picsum.photos/seed/blog1/600/400",
      tag: "Loan Tips",
      title: "5 Ways to Improve Your CIBIL Score Fast",
      date: "24 Feb 2026",
    },
    {
      img: "https://picsum.photos/seed/blog2/600/400",
      tag: "Investment",
      title: "SIP vs Lumpsum: Which is Better in 2026?",
      date: "20 Feb 2026",
    },
    {
      img: "https://picsum.photos/seed/blog3/600/400",
      tag: "Tax",
      title: "Tax Saving Options Under Section 80C",
      date: "16 Feb 2026",
    },
  ];

  const news = [
    {
      tag: "RBI",
      title: "RBI keeps repo rate unchanged at 6.5%",
      time: "2 hours ago",
    },
    {
      tag: "Markets",
      title: "Sensex hits all-time high, Nifty crosses 24,000",
      time: "5 hours ago",
    },
    {
      tag: "Policy",
      title: "New tax regime changes effective from April 2026",
      time: "1 day ago",
    },
  ];

  const team = [
    {
      name: "Aarav Sharma",
      role: "CEO & Founder",
      img: "https://i.pravatar.cc/150?img=15",
    },
    {
      name: "Priya Nair",
      role: "Chief Financial Officer",
      img: "https://i.pravatar.cc/150?img=47",
    },
    {
      name: "Rohan Kapoor",
      role: "Chief Technology Officer",
      img: "https://i.pravatar.cc/150?img=52",
    },
  ];

  return (
    <>
      <AppDownloadPopup />
      <CalculatorModal type={calcType} onClose={() => setCalcType(null)} />

      <style jsx global>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      <section className="bg-gradient-to-b from-emerald-50 via-[#f0fdf7] to-white pt-6 pb-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-3 order-1">
            <span className="inline-block bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-3 py-1 rounded-full">
              ⚡ Instant Approval in 10 Minutes
            </span>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0a1535] leading-snug">
              Apply Loans Online with{" "}
              <span className="text-emerald-700">Instant Approval</span> & Free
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
                  <span className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] font-bold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                className="bg-gradient-to-r from-[#0a1535] to-emerald-700 hover:from-[#0a2a4a] hover:to-emerald-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md shadow-emerald-900/15 transition hover:scale-105"
                onClick={handleApplyNow}
              >
                Apply Now →
              </button>

              <button
                type="button"
                className="bg-white hover:bg-emerald-50 text-[#0a1535] text-sm font-semibold px-5 py-2.5 rounded-lg border border-emerald-200 transition"
                onClick={handleApplyNow}
              >
                Check Eligibility
              </button>
            </div>

            {/* Animated Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-emerald-100">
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

          <div className="order-2 w-full min-w-0">
            <div className="w-full h-[220px] sm:h-[300px] lg:h-[380px] overflow-hidden">
              <DotLottieReact
                src="/animations/loan-animation.json"
                loop
                autoplay
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 px-4 sm:px-8 lg:px-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-xl lg:text-2xl font-bold text-[#0a1535]">
              Our Trusted Partners
            </h2>

            <p className="text-slate-600 text-sm mt-2">
              Banks, NBFCs, Mutual Funds & Fintech platforms
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-white to-transparent" />

            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-white to-transparent" />

            <div className="flex gap-6 w-max animate-scroll">
              {[...partners, ...partners].map((p, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-48 h-32 bg-white rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center gap-2 px-4"
                >
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="w-20 h-20 object-contain rounded-full border border-slate-100 p-1"
                  />

                  <p className="text-sm font-semibold text-[#0a1535] text-center leading-tight">
                    {p.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
          3. APPLICATION PROCESS
      ========================================================= */}

      <section className="bg-slate-50 py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mb-12">
            Application Process
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
            {steps.map((step, i) => (
              <div key={i} className="relative pt-8">
                {/* Step Number */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#2563eb] border-r-[#2563eb] rotate-45" />

                    <div className="absolute inset-1.5 bg-white rounded-full flex items-center justify-center shadow-md border border-blue-100">
                      <span className="text-sm font-bold text-[#0a1535]">
                        {step.num}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-2xl pt-12 pb-4 px-4 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <h3 className="text-center text-sm font-bold text-[#0a1535] mb-3">
                    {step.title}
                  </h3>

                  {/* Dark Blue to Emerald Gradient Card */}
                  <div className="relative overflow-hidden bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 rounded-xl px-3 py-4 min-h-[90px] flex items-center shadow-md shadow-emerald-900/20">
                    {/* Decorative Glow */}
                    <div className="absolute -top-8 -right-8 w-20 h-20 bg-emerald-400/10 rounded-full blur-2xl" />

                    <p className="relative z-10 text-xs text-white font-medium text-center leading-relaxed w-full">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. LOANS DIRECTORY
      ========================================================= */}
      <section className="bg-white py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Loans
            </span>
            <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
              Loans Directory & Application
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Compare, check eligibility, and apply in minutes
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loanTypes.map((loan, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-lg hover:border-blue-400 transition group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center text-xl mb-2.5">
                  {loan.icon}
                </div>
                <h3 className="font-bold text-[#0a1535] text-sm">
                  {loan.name}
                </h3>
                <div className="flex justify-between mt-2.5 text-[10px]">
                  <div>
                    <p className="text-slate-500">From</p>
                    <p className="font-bold text-blue-600 text-sm">
                      {loan.rate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-500">Amount</p>
                    <p className="font-semibold text-[#0a1535] text-[11px]">
                      {loan.amount}
                    </p>
                  </div>
                </div>
                <button className="w-full mt-3 bg-[#0a1535] group-hover:bg-blue-600 text-white text-[11px] font-semibold py-1.5 rounded-md transition">
                  Apply Now →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. CREDIT CARDS HUB
      ========================================================= */}
      <section className="bg-slate-50 py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Credit Cards
            </span>
            <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
              Top Credit Cards 2026
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Reviews, offers & direct apply links
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {creditCards.map((cc, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition group bg-white"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={cc.img}
                    alt={cc.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {cc.tag}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] text-slate-500">{cc.bank}</p>
                  <h3 className="font-bold text-[#0a1535] text-sm group-hover:text-blue-600 transition mt-0.5">
                    {cc.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="text-yellow-500 text-[10px]">
                      ⭐⭐⭐⭐⭐
                    </div>
                    <button className="text-[11px] font-semibold text-blue-600">
                      Apply →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. INTERACTIVE CALCULATORS
      ========================================================= */}
      <section className="bg-[#0a1535] py-12 px-4 sm:px-8 lg:px-16 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
              Free Tools
            </span>
            <h2 className="text-lg lg:text-xl font-bold mt-1">
              Interactive Financial Calculators
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Plan smarter with our easy-to-use calculators
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {calculators.map((c, i) => (
              <div
                key={i}
                onClick={() => setCalcType(c.key)}
                className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-blue-400 transition cursor-pointer group"
              >
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-bold text-sm">{c.name}</h3>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                  {c.desc}
                </p>
                <button className="mt-3 text-[11px] font-semibold text-blue-400 group-hover:text-blue-300">
                  Calculate →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. INVESTMENT & WEALTH
      ========================================================= */}
      <section className="bg-white py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Invest
            </span>
            <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
              Investment & Wealth Management
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {investments.map((inv, i) => (
              <div
                key={i}
                className="text-center p-5 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-2xl mb-3">
                  {inv.icon}
                </div>
                <h3 className="font-bold text-[#0a1535] text-sm">
                  {inv.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1.5">{inv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. INSURANCE SOLUTIONS
      ========================================================= */}
      <section className="bg-slate-50 py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Protect
            </span>
            <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
              Insurance Solutions
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {insurances.map((ins, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 border border-slate-200 hover:shadow-md transition"
              >
                <div className="text-3xl mb-2">{ins.icon}</div>
                <h3 className="font-bold text-[#0a1535] text-sm">
                  {ins.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  {ins.desc}
                </p>
                <button className="mt-3 text-[11px] font-semibold text-blue-600">
                  Compare Plans →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          9. CREDIT SCORE CHECK
      ========================================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1535] via-[#10334b] to-[#116653] py-12 px-4 sm:px-8 lg:px-16 text-white">
        {/* Decorative Background Glows */}
        <div className="absolute -top-24 -right-16 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-[10px] font-bold text-emerald-300 uppercase tracking-[0.2em]">
              Free Credit Score
            </span>

            <h2 className="text-2xl lg:text-3xl font-bold mt-3 mb-4 leading-snug">
              Check Your CIBIL Score — 100% Free
            </h2>

            <p className="text-slate-300 text-sm mb-6 leading-relaxed max-w-lg">
              Get your credit score and unlock personalised tips to improve your
              financial health. Checking your own score does not affect your
              CIBIL score.
            </p>

            <ul className="space-y-3 text-sm mb-7">
              {[
                "Instant score check",
                "Personalised improvement tips",
                "Track your score monthly",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-5 h-5 shrink-0 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-emerald-300 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-slate-200">{item}</span>
                </li>
              ))}
            </ul>

            <button className="bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] text-sm font-bold px-6 py-3 rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/20">
              Check Free Score
              <span className="ml-2">→</span>
            </button>
          </div>

          {/* Right Credit Score Card */}
          <div className="relative overflow-hidden bg-white/[0.08] backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/10">
            {/* Card Glow */}
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-emerald-400/10 rounded-full blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-slate-300">Your Credit Score</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Score range: 300–900
                  </p>
                </div>

                <div className="w-11 h-11 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-emerald-300"
                  >
                    <path d="M12 3 20 7v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
              </div>

              <div className="flex items-end gap-3">
                <p className="text-5xl sm:text-6xl font-bold tracking-tight text-white">
                  <CountUp end={785} duration={1800} />
                </p>
                <span className="mb-2 text-xs font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-3 py-1">
                  Excellent
                </span>
              </div>

              {/* Score Progress */}
              <div className="mt-7">
                <div className="flex justify-between text-[11px] text-slate-300 mb-2">
                  <span>Credit score</span>
                  <span>78%</span>
                </div>

                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 via-teal-400 to-emerald-400"
                    style={{ width: "78%" }}
                  />
                </div>

                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>300 · Poor</span>
                  <span>900 · Excellent</span>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-400/10 flex items-center justify-center text-emerald-300">
                  ✓
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Stay on top of your credit health
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Check your score and understand your credit profile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
          10. TAX PLANNING
      ========================================================= */}

      <section className="bg-white py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
              Tax
            </span>

            <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
              Tax Planning & Filing Services
            </h2>
          </div>

          {/* Tax Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: "📋",
                title: "Tax Saving Options",
                desc: "Explore 80C, 80D & other deductions to save up to ₹1.5 lakh.",
              },
              {
                icon: "📄",
                title: "ITR Filing Guide",
                desc: "Get a step-by-step guide to file your income tax return.",
              },
              {
                icon: "🧑‍💼",
                title: "Expert Assistance",
                desc: "Get professional CA assistance to file your taxes hassle-free.",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="group p-5 rounded-xl bg-gradient-to-br from-[#f0f5ff] to-[#ecfdf5] border border-[#d1deeb] shadow-sm shadow-[#0a1535]/5 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-900/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-emerald-100 flex items-center justify-center text-2xl mb-3">
                  {t.icon}
                </div>

                <h3 className="font-bold text-[#0a1535] text-sm mb-1.5">
                  {t.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.desc}
                </p>

                <button
                  type="button"
                  className="mt-3 text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
                >
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          11. FINANCIAL NEWS
      ========================================================= */}
      <section className="bg-slate-50 py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                News
              </span>
              <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
                Financial News & Market Updates
              </h2>
            </div>
            <button className="hidden sm:block text-xs font-semibold text-blue-600">
              View All →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {news.map((n, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-xl border border-slate-200 hover:shadow-md transition cursor-pointer"
              >
                <span className="inline-block bg-blue-100 text-blue-700 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  {n.tag}
                </span>
                <h3 className="font-bold text-[#0a1535] text-sm mt-2.5 leading-snug hover:text-blue-600 transition">
                  {n.title}
                </h3>
                <p className="text-[10px] text-slate-400 mt-2.5">🕐 {n.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left Content */}
            <div>
              <span className="inline-flex items-center gap-3 text-xs font-bold text-emerald-700 uppercase tracking-[0.25em]">
                <span className="w-10 h-[2px] bg-emerald-600"></span>
                About Us
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0a1535] mt-4 mb-5 leading-tight">
                Making Finance Simple for Every Indian
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-8 mb-7">
                Founded in 2020, BheemLoan is on a mission to democratise access
                to financial products across India. We connect millions of
                borrowers with trusted lenders through our technology-driven
                marketplace.
              </p>

              {/* Compact Stats Cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { end: 5, suffix: "+", label: "Years", icon: "📅" },
                  { end: 50, suffix: "K+", label: "Customers", icon: "👥" },
                  { end: 38, suffix: "+", label: "Partners", icon: "🤝" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center justify-center text-center p-2 sm:p-3 bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-800 rounded-xl border border-emerald-500/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[115px] sm:min-h-[145px]"
                  >
                    {/* Icon */}
                    <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/15 border border-emerald-300/30 flex items-center justify-center text-lg sm:text-2xl mb-2">
                      {item.icon}
                    </div>

                    {/* Animated Number */}
                    <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                      <CountUp
                        end={item.end}
                        suffix={item.suffix}
                        duration={1800}
                      />
                    </p>

                    {/* Label */}
                    <p className="text-[10px] sm:text-sm text-emerald-100 mt-1 font-medium">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {/* Right Image Card */}
            <div className="w-full max-w-[580px] mx-auto lg:max-w-none">
              <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] rounded-2xl overflow-hidden shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85"
                  alt="Modern BheemLoan office"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071735]/85 via-transparent to-transparent"></div>

                {/* Branding */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <div className="inline-flex items-center gap-2 sm:gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0a1535] to-emerald-700 text-white flex items-center justify-center text-xl font-extrabold shadow-lg border border-emerald-300/30">
                      B
                    </div>

                    <div>
                      <h3 className="text-white text-xl sm:text-2xl font-extrabold">
                        BheemLoan
                      </h3>
                      <p className="text-emerald-100 text-xs">
                        Your Finance. Our Priority.
                      </p>
                    </div>
                  </div>

                  <div className="border-l-[3px] border-emerald-400 pl-3">
                    <p className="text-white text-base sm:text-lg font-bold leading-snug">
                      Better Loans.
                      <br />
                      Brighter Futures.
                    </p>

                    <p className="text-slate-200 text-xs mt-1.5 leading-relaxed">
                      Your trusted partner for financial solutions across India.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-12 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Reviews
            </span>
            <h2 className="text-lg lg:text-xl font-bold text-[#0a1535] mt-1">
              Customer Reviews & Testimonials
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Real stories from real customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-xl border border-slate-200 hover:shadow-md transition"
              >
                <div className="text-yellow-500 text-xs mb-2.5">⭐⭐⭐⭐⭐</div>
                <p className="text-slate-700 text-xs leading-relaxed italic mb-4">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-blue-500"
                  />
                  <div>
                    <p className="font-semibold text-[#0a1535] text-xs">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-slate-500">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinancialSolutions />
    </>
  );
};
