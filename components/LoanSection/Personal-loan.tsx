"use client";

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

import { useOtpModal } from "@/context/OtpModalContext";
import { getUserData } from "../../components/ApiService/userApiServices";
import { useModal } from "@/context/ModalContext";

interface LoanProvider {
  id: string;
  name: string;
  logoText: string;
  maxAmount: string;
  interestRate: string;
  tenure: string;
  processingFee: string;
  rating: number;
  applyUrl: string;
  badge?: string;
}

const loanProviders: LoanProvider[] = [
  {
    id: "1",
    name: "MoneyView",
    logoText: "MV",
    maxAmount: "₹10,000 - ₹10 Lakhs",
    interestRate: "1.33% / month",
    tenure: "3 - 60 Months",
    processingFee: "Starts @ 2%",
    rating: 4.7,
    applyUrl: "#",
    badge: "Fast Approval",
  },
  {
    id: "2",
    name: "KreditBee",
    logoText: "KB",
    maxAmount: "₹3,000 - ₹5 Lakhs",
    interestRate: "16% - 29.95% p.a.",
    tenure: "3 - 36 Months",
    processingFee: "2% - 4%",
    rating: 4.5,
    applyUrl: "#",
    badge: "Low Interest",
  },
  {
    id: "3",
    name: "Navi",
    logoText: "NV",
    maxAmount: "Up to ₹20 Lakhs",
    interestRate: "9.9% - 45% p.a.",
    tenure: "3 - 72 Months",
    processingFee: "Zero Fee Deals",
    rating: 4.6,
    applyUrl: "#",
  },
  {
    id: "4",
    name: "Tata Neu",
    logoText: "TN",
    maxAmount: "Up to ₹10 Lakhs",
    interestRate: "10.49% p.a.",
    tenure: "12 - 60 Months",
    processingFee: "Up to 2%",
    rating: 4.8,
    applyUrl: "#",
    badge: "100% Digital",
  },
];

export default function PersonalLoan() {
  const [userData, setUserData] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(true);

  const { openOtpModal } = useOtpModal();
  const { openModal } = useModal();

  useEffect(() => {
    let isMounted = true;

    const checkUser = async () => {
      const phone = Cookies.get("phone");
      const token = Cookies.get("token");

      if (!phone || !token) {
        if (isMounted) {
          setIsChecking(false);
          openOtpModal();
        }
        return;
      }

      try {
        const response = await getUserData(phone);

        const user = response?.data?.data ?? response?.data ?? response;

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
  // Loading screen while checking user
  if (isChecking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-sm font-medium text-[#0a1535]">
            Checking your details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Best Offers
          </span>

          <h2 className="text-3xl font-bold text-[#0a1535] sm:text-4xl mt-4">
            Instant Personal Loan Partners
          </h2>

          <p className="mt-3 text-gray-600 text-base max-w-2xl mx-auto">
            Compare key details, interest rates, and loan tenures from top
            lenders to find the right fit.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loanProviders.map((provider) => (
            <div
              key={provider.id}
              className="relative rounded-2xl p-6 bg-white border border-gray-200 shadow-lg hover:shadow-xl hover:border-emerald-400/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Badge */}
              {provider.badge && (
                <span className="absolute -top-3 right-4 bg-gradient-to-r from-[#0a1535] to-emerald-800 text-emerald-300 border border-emerald-400/30 text-[11px] font-bold px-3 py-0.5 rounded-full shadow-md">
                  {provider.badge}
                </span>
              )}

              <div>
                {/* Logo & Name */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 text-white font-bold text-lg flex items-center justify-center shadow-md">
                      {provider.logoText}
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">
                        {provider.name}
                      </h3>

                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-amber-500 text-sm">★</span>

                        <span className="text-xs font-medium text-gray-600">
                          {provider.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Loan Details */}
                <div className="space-y-3 text-sm">
                  <div className="bg-emerald-50/60 p-3 rounded-lg border border-emerald-100">
                    <span className="text-[11px] text-emerald-800 block uppercase font-semibold tracking-wide">
                      Max Loan Amount
                    </span>

                    <span className="text-base font-bold text-gray-900">
                      {provider.maxAmount}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 px-1">
                    <span className="text-gray-500 text-xs">Interest Rate</span>

                    <span className="font-semibold text-gray-800">
                      {provider.interestRate}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 px-1 border-t border-gray-100">
                    <span className="text-gray-500 text-xs">Tenure</span>

                    <span className="font-semibold text-gray-800">
                      {provider.tenure}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-1 px-1 border-t border-gray-100">
                    <span className="text-gray-500 text-xs">
                      Processing Fee
                    </span>

                    <span className="font-semibold text-gray-800">
                      {provider.processingFee}
                    </span>
                  </div>
                </div>
              </div>

              {/* Apply Now Button */}
              <div className="mt-6 pt-2">
                <button
                  type="button"
                  className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 hover:from-[#0a1535] hover:to-emerald-700 text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-200 text-sm shadow-md hover:scale-[1.02] border border-white/10"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
