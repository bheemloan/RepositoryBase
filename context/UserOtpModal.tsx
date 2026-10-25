"use client";

import { useState, useRef } from "react";
import { useOtpModal } from "@/context/OtpModalContext";

export const UserOtpModal = () => {
  const { isOtpOpen, closeOtpModal } = useOtpModal();
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [loading, setLoading] = useState(false);

  if (!isOtpOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 800);
  };

  const handleOtpChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length < 4) {
      alert("Please enter a valid 4-digit OTP");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("OTP Verified Successfully! 🎉");
      closeOtpModal();
      setStep(1);
      setPhone("");
      setOtp(["", "", "", ""]);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-all duration-300">
      <div className="bg-gradient-to-br from-[#0a1535] via-[#0d2347] to-[#041a14] text-white rounded-3xl max-w-md w-full relative shadow-2xl border border-white/10 overflow-hidden">
        {/* Top Decorative Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header Section */}
        <div className="p-7 pb-5 border-b border-white/10 relative">
          <button
            onClick={() => {
              closeOtpModal();
              setStep(1);
              setOtp(["", "", "", ""]);
            }}
            className="absolute top-5 right-5 bg-white/10 hover:bg-emerald-400/20 text-slate-300 hover:text-emerald-300 rounded-full w-9 h-9 flex items-center justify-center font-bold text-lg transition"
          >
            ✕
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-400/10 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              {step === 1 ? "Secure Login" : "OTP Verification"}
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white">
            {step === 1 ? "Sign in to BheemLoan" : "Enter 4-Digit Code"}
          </h2>
          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
            {step === 1
              ? "Enter your mobile number to securely receive your instant login OTP."
              : `We've sent a 4-digit verification code to +91 ${phone}`}
          </p>
        </div>

        <div className="p-7">
          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Mobile Number
                </label>
                <div className="flex shadow-inner rounded-2xl overflow-hidden border border-white/15 bg-white/[0.04] focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-400/20 transition-all">
                  <span className="flex items-center px-4 bg-white/5 border-r border-white/10 text-sm font-semibold text-slate-300">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    maxLength={10}
                    className="w-full p-3.5 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none tracking-wide font-medium"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] font-extrabold p-4 rounded-2xl shadow-xl shadow-emerald-400/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4 text-[#0a1535]"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      ></path>
                    </svg>
                    Sending Code...
                  </span>
                ) : (
                  <>Continue with OTP ➔</>
                )}
              </button>

              <p className="text-[11px] text-center text-slate-400 mt-2">
                By continuing, you agree to BheemLoan's{" "}
                <span className="text-emerald-300 underline cursor-pointer">
                  Terms & Conditions
                </span>
              </p>
            </form>
          ) : (
            /* STEP 2: Verify OTP Box Grid */
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 text-center">
                  Enter Verification Code
                </label>

                {/* 4 Separate OTP Input Boxes */}
                <div className="flex justify-center gap-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="w-14 h-14 bg-white/[0.06] border border-white/20 rounded-2xl text-center text-2xl font-black text-emerald-300 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 transition-all shadow-inner"
                      required
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs px-1">
                <span className="text-slate-400">Didn't receive the code?</span>
                <button
                  type="button"
                  onClick={() => alert("OTP Resent successfully!")}
                  className="text-emerald-300 hover:text-emerald-200 font-bold transition underline"
                >
                  Resend OTP
                </button>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setOtp(["", "", "", ""]);
                  }}
                  className="w-1/3 bg-white/10 hover:bg-white/15 text-slate-200 font-bold p-3.5 rounded-2xl transition"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-2/3 bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] font-extrabold p-3.5 rounded-2xl shadow-xl shadow-emerald-400/20 transition hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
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
