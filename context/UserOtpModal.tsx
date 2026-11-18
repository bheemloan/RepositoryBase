"use client";

import { useState, useRef } from "react";
import Cookies from "js-cookie";
import { useOtpModal } from "@/context/OtpModalContext";
import { sendOtp, verifyOtp } from "../components/ApiService/userApiServices";
import Link from "next/link";
export const UserOtpModal = () => {
  const { isOtpOpen, closeOtpModal } = useOtpModal();

  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [loading, setLoading] = useState(false);

  if (!isOtpOpen) return null;

  const resetOtp = () => {
    setOtp(["", "", "", "", "", ""]);
  };

  const resetModal = () => {
    closeOtpModal();
    setStep(1);
    setPhone("");
    resetOtp();
  };

  // STEP 1: Send OTP
  const handleSendOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    try {
      await sendOtp(phone);

      resetOtp();
      setStep(2);

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to send OTP. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // OTP INPUT HANDLING
  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const digit = value.slice(-1);
    const newOtp = [...otp];

    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // OTP BACKSPACE HANDLING
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const finalOtp = otp.join("");

    if (!/^\d{6}$/.test(finalOtp)) {
      alert("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const result = await verifyOtp(phone, finalOtp);

      // Supports common backend response formats.
      const token =
        result?.token ??
        result?.data?.token ??
        result?.accessToken ??
        result?.data?.accessToken;

      // Do not save cookies unless the API returns a token.
      if (!token) {
        alert(
          result?.message ||
            "OTP verification did not return an authentication token.",
        );
        return;
      }

      if (result?.success === false || result?.verified === false) {
        alert(result?.message || "Invalid OTP. Please try again.");
        return;
      }

      // Save phone and token in cookies for 7 days.
      const cookieOptions = {
        expires: 7,
        sameSite: "Lax" as const,
        secure: window.location.protocol === "https:",
      };

      Cookies.set("phone", phone, cookieOptions);
      Cookies.set("token", String(token), cookieOptions);
      window.dispatchEvent(new Event("auth-change"));
      alert("OTP Verified Successfully! 🎉");
      resetModal();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "OTP verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOtp = async () => {
    setLoading(true);

    try {
      await sendOtp(phone);
      resetOtp();

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);

      alert("OTP sent successfully!");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to resend OTP. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a1535] via-[#0d2347] to-[#041a14] text-white shadow-2xl">
        {/* Decorative Glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />

        {/* Header */}
        <div className="relative border-b border-white/10 p-7 pb-5">
          <button
            type="button"
            onClick={resetModal}
            aria-label="Close OTP modal"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-lg font-bold text-slate-300 transition hover:bg-emerald-400/20 hover:text-emerald-300"
          >
            ✕
          </button>

          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              {step === 1 ? "Secure Login" : "OTP Verification"}
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white">
            {step === 1 ? "Sign in to BheemLoan" : "Enter 6-Digit Code"}
          </h2>

          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {step === 1
              ? "Enter your mobile number to securely receive your instant login OTP."
              : `We've sent a 6-digit verification code to +91 ${phone}`}
          </p>
        </div>

        {/* Body */}
        <div className="p-7">
          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                  Mobile Number
                </label>

                <div className="flex overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] shadow-inner transition-all focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-400/20">
                  <span className="flex items-center border-r border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-300">
                    🇮🇳 +91
                  </span>

                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="98765 43210"
                    maxLength={10}
                    className="w-full bg-transparent p-3.5 text-sm font-medium tracking-wide text-white placeholder-slate-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 p-4 font-extrabold text-[#0a1535] shadow-xl shadow-emerald-400/20 transition-all hover:scale-[1.01] hover:bg-emerald-300 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending Code..." : "Continue with OTP ➔"}
              </button>

              <p className="mt-1 text-center text-[11px] text-slate-400">
                By continuing, you agree to BheemLoan's{" "}
                <Link
                  href="/terms"
                  onClick={resetModal}
                  className="cursor-pointer text-emerald-300 underline hover:text-emerald-200"
                >
                  Terms & Conditions
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <label className="mb-3 block text-center text-xs font-bold uppercase tracking-wider text-slate-300">
                  Enter Verification Code
                </label>

                {/* Six OTP Inputs */}
                <div className="flex justify-center gap-2 sm:gap-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        inputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      aria-label={`OTP digit ${index + 1}`}
                      className="h-12 w-10 rounded-xl border border-white/20 bg-white/[0.06] text-center text-xl font-black text-emerald-300 shadow-inner transition-all focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 sm:h-14 sm:w-12 sm:rounded-2xl sm:text-2xl"
                      required
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between px-1 text-xs">
                <span className="text-slate-400">Didn't receive the code?</span>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handleResendOtp}
                  className="font-bold text-emerald-300 underline transition hover:text-emerald-200 disabled:opacity-50"
                >
                  Resend OTP
                </button>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setStep(1);
                    resetOtp();
                  }}
                  className="w-1/3 rounded-2xl bg-white/10 p-3.5 font-bold text-slate-200 transition hover:bg-white/15 disabled:opacity-50"
                >
                  ← Back
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-2/3 rounded-2xl bg-emerald-400 p-3.5 font-extrabold text-[#0a1535] shadow-xl shadow-emerald-400/20 transition hover:scale-[1.01] hover:bg-emerald-300 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Verifying..." : "Verify & Login ✓"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
