"use client";

import { useState, useEffect } from "react";

export const AppDownloadPopup = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const handleScroll = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[999] transition-transform duration-300 ease-out ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      {/* Sticky Bottom Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-900 text-white shadow-[0_-10px_40px_rgba(0,0,0,0.3)] border-t border-emerald-400/20">
        {/* Decorative Green Glow */}
        <div className="absolute -top-12 right-1/4 w-32 h-32 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 right-10 w-28 h-28 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Height kam karne ke liye py-2 aur py-2.5 kiya gaya hai */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2 sm:py-2.5 flex items-center justify-between gap-3 sm:gap-4">
          {/* LEFT: Icon + Text */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div className="hidden sm:flex flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-600 items-center justify-center text-lg shadow-md shadow-emerald-950/30 border border-white/10">
              📱
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs sm:text-sm font-bold text-white">
                  Get the BheemLoan App
                </p>

                <span className="hidden sm:inline-block bg-emerald-400 text-[#0a1535] text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">
                  NEW
                </span>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-300 leading-tight truncate">
                Manage loans, track EMI & check CIBIL score on the go
              </p>
            </div>
          </div>

          {/* RIGHT: Store Buttons + Close */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            {/* Google Play */}
            <button
              type="button"
              className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-emerald-500/20 border border-white/20 hover:border-emerald-400/50 rounded-xl px-3 py-1.5 transition-all duration-200"
            >
              <span className="text-lg">▶️</span>
              <div className="text-left leading-tight">
                <p className="text-[8px] text-slate-300">GET IT ON</p>
                <p className="text-[11px] font-semibold whitespace-nowrap">
                  Google Play
                </p>
              </div>
            </button>

            {/* App Store */}
            <button
              type="button"
              className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-emerald-500/20 border border-white/20 hover:border-emerald-400/50 rounded-xl px-3 py-1.5 transition-all duration-200"
            >
              <span className="text-lg">🍎</span>
              <div className="text-left leading-tight">
                <p className="text-[8px] text-slate-300">DOWNLOAD ON</p>
                <p className="text-[11px] font-semibold whitespace-nowrap">
                  App Store
                </p>
              </div>
            </button>

            {/* Mobile Download */}
            <button
              type="button"
              className="sm:hidden bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-300 hover:to-green-400 text-[#0a1535] text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-md shadow-emerald-950/20 transition-all duration-200"
            >
              Download
            </button>

            {/* Close */}
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setVisible(false);
              }}
              aria-label="Close banner"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-red-500 border border-white/10 text-white flex items-center justify-center text-xs transition-all duration-200 flex-shrink-0"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
