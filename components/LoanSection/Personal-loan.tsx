"use client";

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

import { useOtpModal } from "@/context/OtpModalContext";
import { useModal } from "@/context/ModalContext";

import { getUserData } from "../../components/ApiService/userApiServices";
import { lenderslist } from "../ApiService/userApiServices";

interface LoanProvider {
  name: string;
  url: string;
  utm: string;
  interestRate: string;
  loanAmount: string;
  priority: number;
}

export default function PersonalLoan() {
  const [userData, setUserData] = useState<any>(null);
  const [loanProviders, setLoanProviders] = useState<LoanProvider[]>([]);

  const [isChecking, setIsChecking] = useState(true);
  const [isLoadingLenders, setIsLoadingLenders] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
        // Check User Details
        const response = await getUserData(phone);

        const user = response?.data?.data ?? response?.data ?? response;

        if (
          !user ||
          typeof user !== "object" ||
          Object.keys(user).length === 0 ||
          user.success === false
        ) {
          if (isMounted) {
            openModal();
          }
          return;
        }

        if (isMounted) {
          setUserData(user);
          setIsLoadingLenders(true);
        }

        // Fetch Eligible Lenders
        const lenderResponse = await lenderslist(phone);

        if (isMounted) {
          const lenders = lenderResponse?.data;

          if (Array.isArray(lenders)) {
            const sortedLenders = [...lenders].sort(
              (a, b) => a.priority - b.priority,
            );

            setLoanProviders(sortedLenders);
          } else {
            setLoanProviders([]);
            setErrorMessage("No eligible lenders found.");
          }
        }
      } catch (error) {
        console.error("Personal Loan API Error:", error);

        if (isMounted) {
          setErrorMessage("Unable to fetch lenders. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsChecking(false);
          setIsLoadingLenders(false);
        }
      }
    };

    checkUser();

    return () => {
      isMounted = false;
    };
  }, [openOtpModal, openModal]);

  // Initial Loading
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
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Best Offers
          </span>

          <h2 className="text-3xl font-bold text-[#0a1535] sm:text-4xl mt-4">
            Instant Personal Loan Partners
          </h2>

          <p className="mt-3 text-gray-600 text-base max-w-2xl mx-auto">
            Compare key details, interest rates, and loan amounts from our
            eligible lenders to find the right fit.
          </p>
        </div>

        {/* Lender Loading */}
        {isLoadingLenders && (
          <div className="flex justify-center items-center py-12">
            <div className="w-9 h-9 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {!isLoadingLenders && errorMessage && (
          <div className="text-center py-10">
            <p className="text-red-500 text-sm font-medium">{errorMessage}</p>
          </div>
        )}

        {/* No Lenders */}
        {!isLoadingLenders && !errorMessage && loanProviders.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500 text-sm">
              No eligible lenders available right now.
            </p>
          </div>
        )}

        {/* Dynamic Lender Cards */}
        {!isLoadingLenders && loanProviders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loanProviders.map((provider, index) => (
              <div
                key={`${provider.name}-${index}`}
                className="relative rounded-2xl p-6 bg-white border border-gray-200 shadow-lg hover:shadow-xl hover:border-emerald-400/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Animated Top Offer Badge - First 4 Lenders */}
                {index < 4 && (
                  <span className="absolute -top-3 right-4 z-10 overflow-hidden rounded-full px-3 py-1 text-[11px] font-bold text-white bg-gradient-to-r from-[#0a1535] via-emerald-600 to-[#0a1535] bg-[length:200%_auto] animate-[gradient_3s_ease_infinite] shadow-lg shadow-emerald-500/30 border border-emerald-300/40">
                    <span className="inline-flex items-center gap-1">
                      <span className="animate-pulse text-yellow-300">★</span>
                      Top Offer
                    </span>
                  </span>
                )}

                <div>
                  {/* Logo & Name */}
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-4 mb-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white border border-gray-100 p-1 flex items-center justify-center">
                      <img
                        src={provider.url}
                        alt={`${provider.name} logo`}
                        className="w-full h-full object-contain rounded-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight">
                        {provider.name}
                      </h3>

                      <p className="text-xs text-emerald-600 font-medium mt-1">
                        Eligible Lender
                      </p>
                    </div>
                  </div>

                  {/* Loan Details */}
                  <div className="space-y-3 text-sm">
                    {/* Loan Amount */}
                    <div className="bg-emerald-50/60 p-3 rounded-lg border border-emerald-100">
                      <span className="text-[11px] text-emerald-800 block uppercase font-semibold tracking-wide">
                        Loan Amount
                      </span>

                      <span className="text-base font-bold text-gray-900">
                        {provider.loanAmount}
                      </span>
                    </div>

                    {/* Interest Rate */}
                    <div className="flex flex-col gap-1 py-2 px-1">
                      <span className="text-gray-500 text-xs">
                        Interest Rate
                      </span>

                      <span className="font-semibold text-gray-800 text-sm">
                        {provider.interestRate}
                      </span>
                    </div>

                    {/* Priority */}
                    <div className="flex justify-between items-center py-2 px-1 border-t border-gray-100">
                      <span className="text-gray-500 text-xs">
                        Offer Priority
                      </span>

                      <span className="font-semibold text-gray-800">
                        #{provider.priority}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Apply Now */}
                <div className="mt-6 pt-2">
                  <a
                    href={provider.utm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 hover:from-[#0a1535] hover:to-emerald-700 text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-200 text-sm shadow-md hover:scale-[1.02] border border-white/10"
                  >
                    Apply Now →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
