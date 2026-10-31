"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useModal } from "@/context/ModalContext";
import { saveUserInfo } from "@/components/ApiService/userApiServices";

export const UserGlobleForm = () => {
  const router = useRouter();

  const { isOpen, closeModal } = useModal();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Form close and redirect to Home
  const handleClose = () => {
    closeModal();
    router.push("/");
  };

  // Form data state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    gender: "",
    dob: "",
    city: "",
    state: "",
    pincode: "",
    employment: "",
    income: "",
    pan: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await saveUserInfo(formData);

      console.log("Data successfully saved:", response);

      closeModal();
      setStep(1);

      setShowSuccessToast(true);

      setTimeout(() => {
        setShowSuccessToast(false);
      }, 4000);
    } catch (error) {
      console.error("Error saving user info:", error);
      alert("Kuch error aa gaya, kripya dobara koshish karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Form Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300">
          <div className="bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-950 text-white rounded-2xl max-w-lg w-full relative shadow-2xl border border-white/10 overflow-hidden">
            {/* Header Section */}
            <div className="p-6 pb-4 border-b border-white/10 relative">
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-4 right-4 bg-white/10 hover:bg-emerald-400/20 text-slate-300 hover:text-emerald-300 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg transition"
              >
                ✕
              </button>

              <div className="flex items-center gap-1.5 text-2xl font-bold tracking-wide">
                <span className="text-white">Bheem</span>
                <span className="text-emerald-300">Loan</span>
              </div>

              <p className="text-xs text-slate-300 mt-1">
                Fill in your details for instant approval & credit offers.
              </p>

              {/* Step Progress Bar */}
              <div className="flex items-center gap-2 mt-5">
                <div
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    step >= 1
                      ? "bg-emerald-400 shadow-sm shadow-emerald-400/50"
                      : "bg-white/10"
                  }`}
                />

                <div
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    step >= 2
                      ? "bg-emerald-400 shadow-sm shadow-emerald-400/50"
                      : "bg-white/10"
                  }`}
                />

                <div
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    step >= 3
                      ? "bg-emerald-400 shadow-sm shadow-emerald-400/50"
                      : "bg-white/10"
                  }`}
                />
              </div>

              <div className="flex justify-between text-[11px] text-slate-300 mt-2 font-medium">
                <span
                  className={step === 1 ? "text-emerald-300 font-bold" : ""}
                >
                  1. Personal Info
                </span>

                <span
                  className={step === 2 ? "text-emerald-300 font-bold" : ""}
                >
                  2. Address
                </span>

                <span
                  className={step === 3 ? "text-emerald-300 font-bold" : ""}
                >
                  3. Financial
                </span>
              </div>
            </div>

            {/* Form Body */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* STEP 1: Personal Details */}
                {step === 1 && (
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                        Full Name (As per PAN)
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="9876543210"
                          maxLength={10}
                          className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                          Gender
                        </label>

                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                          className="w-full p-3 bg-[#0a1535] border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                          required
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                          Date of Birth
                        </label>

                        <input
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition [color-scheme:dark]"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] font-bold p-3.5 rounded-xl shadow-lg shadow-emerald-400/20 mt-4 transition hover:scale-[1.01]"
                    >
                      Continue to Address →
                    </button>
                  </div>
                )}

                {/* STEP 2: Address & Location */}
                {step === 2 && (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                          City
                        </label>

                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="e.g. Delhi"
                          className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                          State
                        </label>

                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="e.g. Delhi NCR"
                          className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                        Pincode
                      </label>

                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        placeholder="e.g. 110001"
                        maxLength={6}
                        className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                        required
                      />
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-1/2 bg-white/10 hover:bg-white/20 text-slate-200 font-semibold p-3.5 rounded-xl transition"
                      >
                        ← Back
                      </button>

                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="w-1/2 bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] font-bold p-3.5 rounded-xl shadow-lg shadow-emerald-400/20 transition hover:scale-[1.01]"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Employment & Financial Info */}
                {step === 3 && (
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                        Employment Type
                      </label>

                      <select
                        name="employment"
                        value={formData.employment}
                        onChange={handleChange}
                        className="w-full p-3 bg-[#0a1535] border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                        required
                      >
                        <option value="">Select Employment Type</option>
                        <option value="Salaried">Salaried</option>
                        <option value="Self-Employed">Self-Employed</option>
                        <option value="Business">Business</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                        Annual Income (₹)
                      </label>

                      <input
                        type="number"
                        name="income"
                        value={formData.income}
                        onChange={handleChange}
                        placeholder="e.g. 600000"
                        className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-200 uppercase tracking-wider mb-1">
                        PAN Card Number
                      </label>

                      <input
                        type="text"
                        name="pan"
                        value={formData.pan}
                        onChange={handleChange}
                        placeholder="ABCDE1234F"
                        maxLength={10}
                        className="w-full p-3 bg-white/[0.06] border border-white/15 rounded-xl text-sm text-emerald-300 uppercase font-mono tracking-wider placeholder-slate-400 focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300 transition"
                        required
                      />
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-1/2 bg-white/10 hover:bg-white/20 text-slate-200 font-semibold p-3.5 rounded-xl transition"
                      >
                        ← Back
                      </button>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-1/2 bg-emerald-400 hover:bg-emerald-300 text-[#0a1535] font-bold p-3.5 rounded-xl shadow-lg shadow-emerald-400/20 transition hover:scale-[1.01] disabled:opacity-50"
                      >
                        {loading ? "Submitting..." : "Get Offers 🚀"}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed bottom-6 left-6 z-[60] flex items-center gap-3 bg-[#0a1535] text-white px-5 py-4 rounded-2xl shadow-2xl border border-emerald-400/40 animate-bounce transition-all duration-300">
          <div className="w-9 h-9 rounded-full bg-emerald-400 text-[#0a1535] flex items-center justify-center font-bold text-lg shadow-md">
            ✓
          </div>

          <div>
            <h4 className="text-sm font-bold text-emerald-300">
              Application Submitted!
            </h4>

            <p className="text-xs text-slate-300">
              Your details have been received successfully.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSuccessToast(false)}
            className="ml-3 text-slate-400 hover:text-white font-bold text-sm"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};

