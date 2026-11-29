"use client";

import { useState, useEffect, useRef } from "react";

export function InitialLoader({ children }: { children: React.ReactNode }) {
  const [shouldRender, setShouldRender] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const hasLoaded = localStorage.getItem("bheemLoanLoaded");

    if (hasLoaded) {
      setShouldRender(false);
      return;
    }

    fadeTimerRef.current = setTimeout(() => {
      setIsFadingOut(true);
    }, 2800);

    hideTimerRef.current = setTimeout(() => {
      setShouldRender(false);
      localStorage.setItem("in-bl-screen", "true");
    }, 3200);

    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  return (
    <>
      {shouldRender && (
        <div
          className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-white px-4 transition-opacity duration-500 ease-out ${
            isFadingOut ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          {/* Background Soft Flowing Waves & Orbs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="wave-blob-1 absolute -top-24 -left-24 h-[440px] w-[440px] rounded-full bg-gradient-to-tr from-emerald-200/50 via-teal-100/40 to-transparent blur-3xl" />
            <div className="wave-blob-2 absolute -bottom-28 -right-24 h-[470px] w-[470px] rounded-full bg-gradient-to-tl from-sky-200/50 via-emerald-100/40 to-transparent blur-3xl" />

            <svg
              className="wave-svg-move absolute bottom-0 left-0 w-[200%] h-48 sm:h-72 opacity-35"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="bheemWaveGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                fill="url(#bheemWaveGrad)"
                d="M0,192L60,186.7C120,181,240,171,360,181.3C480,192,600,224,720,218.7C840,213,960,171,1080,160C1200,149,1320,171,1380,181.3L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              />
            </svg>
          </div>

          {/* Main Layout: Bheem [Phone] Loan */}
          <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-4">
            {/* LEFT SIDE TEXT: Bheem */}
            <h1 className="bheem-left-anim text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 select-none drop-shadow-sm">
              Bheem
            </h1>

            {/* CENTER VERTICAL PHONE WITH CUSTOM FINTECH DASHBOARD */}
            <div className="relative flex items-center justify-center shrink-0">
              <div className="phone-shadow-pulse absolute -inset-3 rounded-[40px] bg-gradient-to-tr from-emerald-500/30 via-slate-900/25 to-sky-500/30 blur-2xl -z-10" />

              <div className="phone-center-anim relative flex h-[350px] w-[175px] sm:h-[430px] sm:w-[215px] flex-col justify-between rounded-[32px] border-[4px] sm:border-[5px] border-slate-900 bg-[#081121] p-2.5 sm:p-3 shadow-[0_30px_60px_-12px_rgba(8,21,43,0.65)] overflow-hidden text-white">
                {/* Phone Header */}
                <div className="flex items-center justify-between text-[7px] text-slate-300 px-1 pt-0.5 border-b border-slate-800/60 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[8px] font-bold">
                      B
                    </div>
                    <span className="font-bold text-[8px] tracking-wide text-white">
                      BheemLoan
                    </span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* Dashboard Inner Content */}
                <div className="my-1.5 flex flex-col gap-2 overflow-hidden text-[9px]">
                  {/* Hero Banner Card */}
                  <div className="bg-gradient-to-r from-emerald-950/60 to-cyan-950/60 border border-emerald-500/30 rounded-xl p-2.5 flex flex-col justify-between shadow-inner">
                    <div className="text-[7px] text-emerald-400 font-bold uppercase tracking-wider">
                      ⚡ Instant Approval
                    </div>
                    <div className="text-[11px] font-extrabold text-white mt-1">
                      Get up to ₹5,00,000
                    </div>
                    <div className="text-[6px] text-slate-300 mt-0.5">
                      Zero paperwork • Direct transfer
                    </div>
                    <div className="mt-2 text-[7px] bg-emerald-500 text-slate-950 py-1 px-2 rounded-lg text-center font-extrabold shadow">
                      Apply Now →
                    </div>
                  </div>

                  {/* Quick Categories Grid */}
                  <div>
                    <div className="text-[8px] font-bold text-slate-300 mb-1">
                      Loan Categories
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="bg-[#101d36] border border-slate-800 p-1.5 rounded-xl text-center flex flex-col items-center">
                        <span className="text-[9px]">💼</span>
                        <span className="text-[6px] font-medium text-slate-200 mt-0.5">
                          Personal
                        </span>
                      </div>
                      <div className="bg-[#101d36] border border-slate-800 p-1.5 rounded-xl text-center flex flex-col items-center">
                        <span className="text-[9px]">⚡</span>
                        <span className="text-[6px] font-medium text-slate-200 mt-0.5">
                          Quick
                        </span>
                      </div>
                      <div className="bg-[#101d36] border border-slate-800 p-1.5 rounded-xl text-center flex flex-col items-center">
                        <span className="text-[9px]">🏡</span>
                        <span className="text-[6px] font-medium text-slate-200 mt-0.5">
                          Home
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom App Navigation Bar */}
                <div className="bg-[#050b14] border-t border-slate-800/80 py-1.5 px-3 flex justify-between items-center text-[7px] text-slate-400">
                  <div className="flex flex-col items-center text-emerald-400 gap-0.5">
                    <span className="text-[9px]">🏠</span>
                    <span className="scale-90 font-medium">Home</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[9px]">📊</span>
                    <span className="scale-90">Loans</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[9px]">👤</span>
                    <span className="scale-90">Profile</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE TEXT: Loan */}
            <h1 className="loan-right-anim text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-emerald-600 select-none drop-shadow-sm">
              Loan
            </h1>
          </div>

          <style>{`
            @keyframes waveSlide {
              0% { transform: translateX(0); }
              50% { transform: translateX(-25%); }
              100% { transform: translateX(0); }
            }

            @keyframes waveFloat1 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(35px, 25px) scale(1.08); }
            }

            @keyframes waveFloat2 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(-35px, -25px) scale(1.1); }
            }

            @keyframes phonePopUp {
              0% {
                opacity: 0;
                transform: translateY(25px) scale(0.9);
              }
              100% {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }

            @keyframes slideLeftAndFloat {
              0% {
                opacity: 0;
                transform: translateX(-45px) scale(0.95);
              }
              70% {
                opacity: 1;
                transform: translateX(4px) scale(1.02);
              }
              100% {
                opacity: 1;
                transform: translateX(0) scale(1);
              }
            }

            @keyframes slideRightAndFloat {
              0% {
                opacity: 0;
                transform: translateX(45px) scale(0.95);
              }
              70% {
                opacity: 1;
                transform: translateX(-4px) scale(1.02);
              }
              100% {
                opacity: 1;
                transform: translateX(0) scale(1);
              }
            }

            @keyframes shadowPulse {
              0%, 100% { opacity: 0.75; transform: scale(0.98); }
              50% { opacity: 1; transform: scale(1.04); }
            }

            .wave-svg-move {
              animation: waveSlide 7s ease-in-out infinite;
            }
            .wave-blob-1 {
              animation: waveFloat1 5s ease-in-out infinite;
            }
            .wave-blob-2 {
              animation: waveFloat2 6s ease-in-out infinite;
            }
            .phone-shadow-pulse {
              animation: shadowPulse 2.5s ease-in-out infinite;
            }
            .phone-center-anim {
              animation: phonePopUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            .bheem-left-anim {
              animation: slideLeftAndFloat 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
            }
            .loan-right-anim {
              animation: slideRightAndFloat 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
            }
          `}</style>
        </div>
      )}
      {children}
    </>
  );
}
