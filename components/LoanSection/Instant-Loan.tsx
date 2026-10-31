"use client";

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

import { useOtpModal } from "@/context/OtpModalContext";
import { useModal } from "@/context/ModalContext";
import { getUserData } from "../../components/ApiService/userApiServices";

interface InstantLoanOffer {
  id: string;
  provider: string;
  tagline: string;
  disbursalTime: string;
  maxAmount: string;
  interestRate: string;
  features: string[];
  applyUrl: string;
  isPopular?: boolean;
}

const instantOffers: InstantLoanOffer[] = [
  {
    id: "1",
    provider: "FlexiSalary",
    tagline: "Instant Cash for Salaried Professionals",
    disbursalTime: "10 Minutes",
    maxAmount: "Up to ₹3,00,000",
    interestRate: "Starts @ 1.5% / month",
    features: [
      "No Collateral Needed",
      "100% Digital Process",
      "Flexible Repayment",
    ],
    applyUrl: "#",
    isPopular: true,
  },
  {
    id: "2",
    provider: "SmartCoin",
    tagline: "Quick Emergency Micro-Loans",
    disbursalTime: "5 Minutes",
    maxAmount: "Up to ₹1,00,000",
    interestRate: "1.75% / month",
    features: [
      "Zero Paperwork",
      "Low Credit Score Allowed",
      "Direct Bank Transfer",
    ],
    applyUrl: "#",
  },
  {
    id: "3",
    provider: "Fibe (EarlySalary)",
    tagline: "Instant Approval Credit Line",
    disbursalTime: "2 Minutes",
    maxAmount: "Up to ₹5,00,000",
    interestRate: "0% Interest for 30 Days",
    features: [
      "Pay Later Option",
      "Instant Disbursal",
      "Minimal Documentation",
    ],
    applyUrl: "#",
  },
];

export default function InstantLoan() {
  const [userData, setUserData] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(true);

  const { openOtpModal } = useOtpModal();
  const { openModal } = useModal();

  // Automatically check user when Instant Loan page opens
  useEffect(() => {
    let isMounted = true;

    const checkUser = async () => {
      // Get phone and token from cookies
      const phone = Cookies.get("phone");
      const token = Cookies.get("token");

      console.log("Phone:", phone);
      console.log("Token Available:", !!token);

      // If phone or token is missing, open OTP modal
      if (!phone || !token) {
        if (isMounted) {
          setIsChecking(false);
          openOtpModal();
        }
        return;
      }

      try {
        // Call Get User API
        const response = await getUserData(phone);

        console.log("Get User API Response:", response);

        // Support Axios and direct API response
        const user = response?.data?.data ?? response?.data ?? response;

        // Check whether user data exists
        if (
          user &&
          typeof user === "object" &&
          Object.keys(user).length > 0 &&
          user.success !== false
        ) {
          if (isMounted) {
            setUserData(user);
          }
        } else {
          // User not found, open generic form modal
          if (isMounted) {
            openModal();
          }
        }
      } catch (error) {
        console.error("Get User API Error:", error);

        if (isMounted) {
          openModal();
        }
      } finally {
        if (isMounted) {
          setIsChecking(false);
        }
      }
    };

    checkUser();

    return () => {
      isMounted = false;
    };
  }, [openOtpModal, openModal]);

  // Loading screen
  if (isChecking) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin" />

        <p className="mt-4 text-sm font-semibold text-[#0a1535]">
          Checking your details...
        </p>
      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-gray-200 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Express Disbursal
              </span>
            </div>

            <h2 className="text-3xl font-extrabold text-[#0a1535] sm:text-4xl mt-2">
              Instant Cash Loans
            </h2>
          </div>

          <p className="text-gray-500 text-sm max-w-md mt-2 md:mt-0">
            Get emergency funds credited directly to your bank account within
            minutes with 0 paperwork.
          </p>
        </div>

        {/* Instant Loan Offers */}
        <div className="space-y-6">
          {instantOffers.map((offer) => (
            <div
              key={offer.id}
              className={`relative bg-white rounded-2xl p-6 sm:p-8 border transition-all duration-300 hover:shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                offer.isPopular
                  ? "border-emerald-500 shadow-emerald-100/50 shadow-xl"
                  : "border-gray-200 shadow-sm"
              }`}
            >
              {/* Popular Badge */}
              {offer.isPopular && (
                <span className="absolute -top-3 left-6 bg-emerald-500 text-white text-[11px] font-bold px-3 py-1 rounded-md tracking-wider uppercase shadow-sm">
                  ⚡ Most Requested
                </span>
              )}

              {/* Left Column: Details */}
              <div className="space-y-3 lg:max-w-md">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-2xl font-bold text-[#0a1535]">
                    {offer.provider}
                  </h3>

                  <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-emerald-200">
                    ⏱️ {offer.disbursalTime}
                  </span>
                </div>

                <p className="text-sm text-gray-500 font-medium">
                  {offer.tagline}
                </p>

                {/* Features Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {offer.features.map((feat, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Middle Column: Stats */}
              <div className="grid grid-cols-2 gap-4 border-y lg:border-y-0 lg:border-x border-gray-100 py-4 lg:py-0 lg:px-8">
                <div>
                  <span className="text-xs text-gray-400 block font-medium">
                    Max Loan Limit
                  </span>

                  <span className="text-xl font-extrabold text-[#0a1535]">
                    {offer.maxAmount}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-gray-400 block font-medium">
                    Interest Rate
                  </span>

                  <span className="text-xl font-bold text-emerald-600">
                    {offer.interestRate}
                  </span>
                </div>
              </div>

              {/* Right Column: Action Button */}
              <div className="lg:w-48 shrink-0">
                <a
                  href={offer.applyUrl}
                  className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 hover:from-[#0a1535] hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 text-sm shadow-md hover:scale-[1.02] border border-white/10"
                >
                  Get Cash Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
