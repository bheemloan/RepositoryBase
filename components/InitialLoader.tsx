"use client";

import { useState, useEffect, useRef } from "react";

export function InitialLoader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Securing your instant loan experience...";
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const hasLoaded = localStorage.getItem("bheemLoanLoaded");

    if (hasLoaded) {
      setIsLoading(false);
      return;
    }

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 35);

    timerRef.current = setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem("bheemLoanLoaded", "true");
    }, 5000);

    return () => {
      clearInterval(typingInterval);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a1535] text-white">
        <div className="absolute h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl animate-pulse" />

        <div className="relative z-10 flex flex-col items-center gap-5 text-center px-4">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-400/30 bg-white/[0.04] shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-emerald-400 border-t-transparent opacity-75" />
            <span className="text-2xl font-black tracking-tighter text-emerald-300 animate-pulse">
              ₹
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              Bheem<span className="text-emerald-400">Loan</span>
            </h1>

            <p className="text-xs font-medium tracking-wide text-slate-400 min-h-[1.5rem]">
              {displayedText}
              <span className="inline-block w-1 h-3 ml-0.5 bg-emerald-400 animate-pulse" />
            </p>
          </div>

          <div className="w-40 h-1 overflow-hidden rounded-full bg-white/10 mt-2">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 animate-[loadingBar_5s_ease-in-out_forwards]" />
          </div>
        </div>

        <style jsx>{`
          @keyframes loadingBar {
            0% {
              width: 0%;
            }
            100% {
              width: 100%;
            }
          }
        `}</style>
      </div>
    );
  }

  return <>{children}</>;
}
