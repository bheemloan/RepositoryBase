"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

import { useOtpModal } from "@/context/OtpModalContext";
import { useModal } from "@/context/ModalContext";

import { getUserData } from "../../components/ApiService/userApiServices";

type CardType = "credit" | "personal";

export default function HomeBottomCard() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [cardType, setCardType] = useState<CardType>("credit");

  const router = useRouter();

  const { openOtpModal } = useOtpModal();
  const { openModal } = useModal();

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mountedRef = useRef(false);
  const isVisibleRef = useRef(false);

  // Next card to display
  const nextCardRef = useRef<CardType>("personal");

  // Check cookies
  const hasAuthCookies = () => {
    return Boolean(Cookies.get("phone") && Cookies.get("token"));
  };

  // Show card
  const showCard = (type: CardType) => {
    if (!mountedRef.current) return;

    isVisibleRef.current = true;
    setCardType(type);
    setIsVisible(true);
  };

  // Hide card
  const hideCard = () => {
    isVisibleRef.current = false;
    setIsVisible(false);
  };

  // Continuous 15-second checking loop
  const scheduleNextCheck = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;

      // If user is logged in, hide popup
      if (hasAuthCookies()) {
        hideCard();
      } else {
        // Show next card only if previous card is closed
        if (!isVisibleRef.current) {
          const nextCard = nextCardRef.current;

          showCard(nextCard);

          // Alternate cards
          nextCardRef.current = nextCard === "personal" ? "credit" : "personal";
        }
      }

      // Continue checking every 15 seconds
      scheduleNextCheck();
    }, 15000);
  };

  // Initial popup + continuous loop
  useEffect(() => {
    mountedRef.current = true;

    initialTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;

      if (!hasAuthCookies()) {
        showCard("credit");
        nextCardRef.current = "personal";
      }

      scheduleNextCheck();
    }, 5000);

    return () => {
      mountedRef.current = false;

      if (initialTimerRef.current) {
        clearTimeout(initialTimerRef.current);
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Close popup: next card after 15 seconds
  const handleClose = () => {
    hideCard();
    scheduleNextCheck();
  };

  // Explore button
  const handleExploreClick = async () => {
    if (isLoading) return;

    const phone = Cookies.get("phone");
    const token = Cookies.get("token");

    // If user is not logged in
    if (!phone || !token) {
      hideCard();
      scheduleNextCheck();
      openOtpModal();
      return;
    }

    setIsLoading(true);

    try {
      const response = await getUserData(phone);

      const user = response?.data?.data ?? response?.data ?? response;

      if (
        !user ||
        typeof user !== "object" ||
        Object.keys(user).length === 0 ||
        user.success === false
      ) {
        hideCard();
        scheduleNextCheck();
        openModal();
        return;
      }

      hideCard();

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      if (cardType === "personal") {
        router.push("/loans/personal");
      } else {
        router.push("/credit-card");
      }
    } catch (error) {
      console.error("Get User API Error:", error);

      hideCard();
      scheduleNextCheck();
      openModal();
    } finally {
      setIsLoading(false);
    }
  };

  if (!isVisible) return null;

  const isPersonal = cardType === "personal";

  return (
    <div className="fixed bottom-16 left-4 z-[40] w-[90vw] max-w-[280px] animate-swing sm:bottom-12 sm:left-6 sm:w-[300px]">
      <div
        className={`relative animate-popup overflow-hidden rounded-[24px] border p-4 text-white shadow-[0_25px_60px_-10px_rgba(0,0,0,0.5)] sm:p-5 ${
          isPersonal
            ? "border-emerald-700/50 bg-gradient-to-br from-[#031530] via-[#063B37] to-emerald-950"
            : "border-slate-700/65 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950"
        }`}
      >
        {/* Background Effects */}
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-500/20 blur-2xl" />

        <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-blue-500/20 blur-2xl" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute right-3 top-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
        >
          ×
        </button>

        <div className="relative z-10">
          {/* Brand */}
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-[10px] font-black text-slate-950 shadow-md shadow-emerald-500/30">
              BL
            </div>

            <p className="text-sm font-bold tracking-tight text-white">
              Bheem<span className="text-emerald-400">Loan</span>
            </p>
          </div>

          {/* PERSONAL LOAN CARD */}
          {isPersonal ? (
            <>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                Personal Loan Offers
              </p>

              <h2 className="mt-1 text-[19px] font-black leading-tight text-white sm:text-[21px]">
                Need Extra Money?
                <br />
                <span className="text-emerald-400">We've Got You!</span>
              </h2>

              <p className="mt-1.5 max-w-[230px] text-[10px] leading-relaxed text-slate-300 sm:text-[11px]">
                Get access to personal loan options for your needs with
                BheemLoan.
              </p>

              {/* Personal Loan Graphic */}
              <div className="relative my-3 flex h-[100px] items-center justify-center sm:my-4">
                <div className="animate-float relative flex h-[82px] w-[155px] flex-col justify-between rounded-xl border border-white/20 bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-700 p-3 text-slate-950 shadow-xl shadow-emerald-950/40">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black">
                      PERSONAL LOAN
                    </span>
                    <span className="text-sm">₹</span>
                  </div>

                  <div>
                    <p className="text-[8px] font-bold uppercase text-slate-900/80">
                      Loan Options
                    </p>

                    <p className="text-base font-black tracking-tight">
                      Up to ₹5 Lakh
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal Loan Button */}
              <button
                onClick={handleExploreClick}
                disabled={isLoading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-75 sm:py-3"
              >
                {isLoading ? "Verifying..." : "Explore Personal Loans →"}
              </button>
            </>
          ) : (
            /* CREDIT CARD */
            <>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                Smart Financial Solutions
              </p>

              <h2 className="mt-1 text-[18px] font-black leading-tight text-white sm:text-[20px]">
                Your Dream.
                <br />
                <span className="text-emerald-400">Your Loan.</span>
              </h2>

              <p className="mt-1.5 max-w-[230px] text-[10px] leading-relaxed text-slate-300 sm:text-[11px]">
                Explore instant loan options and credit card offers with
                BheemLoan.
              </p>

              {/* Credit Card Graphic */}
              <div className="relative my-3 flex h-[95px] items-center justify-center sm:my-4 sm:h-[105px]">
                <div className="animate-float relative flex h-[80px] w-[140px] flex-col justify-between rounded-xl border border-white/25 bg-gradient-to-r from-emerald-500 to-teal-600 p-3 text-slate-950 shadow-xl shadow-emerald-950/40 sm:h-[85px] sm:w-[155px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black tracking-wide sm:text-[10px]">
                      BheemLoan
                    </span>

                    <span className="text-xs">✦</span>
                  </div>

                  <div>
                    <p className="text-[7px] font-bold uppercase text-slate-900/80 sm:text-[8px]">
                      Pre-Approved
                    </p>

                    <p className="text-sm font-black tracking-tight sm:text-base">
                      ₹ 5,00,000
                    </p>
                  </div>
                </div>
              </div>

              {/* Credit Card Button */}
              <button
                onClick={handleExploreClick}
                disabled={isLoading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-75 sm:py-3"
              >
                {isLoading ? "Verifying..." : "Explore Credit Cards →"}
              </button>
            </>
          )}

          {/* Footer */}
          <p className="mt-2.5 text-center text-[9px] font-medium text-slate-400">
            Your Trusted Financial Partner
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes popup {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes swing {
          0% {
            transform: rotate(7deg);
          }
          50% {
            transform: rotate(7deg);
          }
          100% {
            transform: rotate(7deg);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0px) rotate(2deg);
          }
          50% {
            transform: translateY(-6px) rotate(5deg);
          }
          100% {
            transform: translateY(0px) rotate(2deg);
          }
        }

        .animate-popup {
          animation: popup 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .animate-swing {
          animation: swing 3s ease-in-out infinite;
          transform-origin: bottom left;
        }

        .animate-float {
          animation: float 3.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-popup,
          .animate-swing,
          .animate-float {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
