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

    // 2.6s ke baad fade-out shuru, 3s (3000ms) par complete
    fadeTimerRef.current = setTimeout(() => {
      setIsFadingOut(true);
    }, 2600);

    hideTimerRef.current = setTimeout(() => {
      setShouldRender(false);
      localStorage.setItem("bheemLoanLoaded", "true");
    }, 3000);

    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  return (
    <>
      {shouldRender && (
        <div
          className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-white px-6 transition-opacity duration-400 ease-out ${
            isFadingOut ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative flex flex-col items-center justify-center px-14 py-12">
            {/* Borderless Organic Paint/Ink Splash Behind Logo */}
            <div className="bheem-splash-anim pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -inset-6 rounded-[46%_54%_62%_38%/52%_41%_59%_48%] bg-[#08152b] blur-xl opacity-95" />
              <div className="absolute -left-10 top-1/2 h-28 w-40 -translate-y-1/2 rounded-full bg-[#0f294a] blur-2xl opacity-85" />
              <div className="absolute -right-8 top-1/2 h-24 w-36 -translate-y-1/2 rounded-full bg-[#064e3b] blur-2xl opacity-75" />
            </div>

            {/* Logo Reveal */}
            <div className="overflow-hidden py-1">
              <img
                src="/images/Logo.png"
                alt="BheemLoan"
                className="bheem-logo-anim h-12 w-auto max-w-[82vw] object-contain sm:h-14"
              />
            </div>

            {/* Thin Expanding Line */}
            <div className="mt-3.5 h-[2px] w-44 sm:w-56 overflow-hidden rounded-full bg-white/15">
              <div className="bheem-line-anim h-full w-full origin-left bg-gradient-to-r from-[#38bdf8] via-[#10b981] to-[#34d399]" />
            </div>
          </div>

          <style>{`
            @keyframes bheemSplashSpread {
              0% {
                opacity: 0;
                transform: translateX(-80px) scale(0.45) rotate(-6deg);
              }
              60% {
                opacity: 1;
                transform: translateX(6px) scale(1.03) rotate(1deg);
              }
              100% {
                opacity: 1;
                transform: translateX(0) scale(1) rotate(0deg);
              }
            }

            @keyframes bheemLogoReveal {
              0% {
                opacity: 0;
                transform: translateX(-20px);
                clip-path: inset(0 100% 0 0);
              }
              100% {
                opacity: 1;
                transform: translateX(0);
                clip-path: inset(0 0 0 0);
              }
            }

            @keyframes bheemLineExpand {
              0% {
                transform: scaleX(0);
                opacity: 0.3;
              }
              100% {
                transform: scaleX(1);
                opacity: 1;
              }
            }

            .bheem-splash-anim {
              animation: bheemSplashSpread 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }

            .bheem-logo-anim {
              animation: bheemLogoReveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both;
            }

            .bheem-line-anim {
              animation: bheemLineExpand 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
            }
          `}</style>
        </div>
      )}
      {children}
    </>
  );
}
