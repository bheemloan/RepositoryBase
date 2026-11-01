"use client";

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";

import { useOtpModal } from "@/context/OtpModalContext";
import { useModal } from "@/context/ModalContext";
import {
  getUserData,
  lenderslistSec,
} from "../../components/ApiService/userApiServices";

interface InstantLoanOffer {
  name: string;
  url: string;
  utm: string;
  interestRate: string;
  loanAmount: string;
}

export default function InstantLoan() {
  const [instantOffers, setInstantOffers] = useState<InstantLoanOffer[]>([]);
  const [isChecking, setIsChecking] = useState(true);
  const [apiError, setApiError] = useState("");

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
        // Step 1: Verify user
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
            setIsChecking(false);
          }
          return;
        }

        // Step 2: Fetch Instant Loan Lenders
        try {
          const lenderResponse = await lenderslistSec(phone);

          console.log("Instant Loan API Response:", lenderResponse);

          const lenders = Array.isArray(lenderResponse?.data)
            ? lenderResponse.data
            : [];

          if (isMounted) {
            setInstantOffers(lenders);
          }
        } catch (error) {
          console.error("Instant Loan API Error:", error);

          if (isMounted) {
            setApiError("Unable to load loan offers. Please try again.");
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
            Explore instant loan offers from our lending partners and choose an
            option that suits your needs.
          </p>
        </div>

        {/* API Error */}
        {apiError && (
          <div className="text-center py-10 bg-white rounded-2xl border border-red-100">
            <p className="text-red-500 font-semibold">{apiError}</p>
          </div>
        )}

        {/* No Lenders */}
        {!apiError && instantOffers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
            <h3 className="text-xl font-bold text-[#0a1535]">
              No Loan Offers Available
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Currently, no instant loan offers are available for your profile.
            </p>
          </div>
        )}

        {/* Dynamic Instant Loan Offers */}
        {!apiError && instantOffers.length > 0 && (
          <div className="space-y-6">
            {instantOffers.map((offer, index) => (
              <div
                key={`${offer.name}-${index}`}
                className="relative bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-emerald-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left Column: Logo and Details */}
                <div className="space-y-3 lg:max-w-md">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="w-16 h-16 rounded-xl bg-slate-50 border border-gray-100 flex items-center justify-center p-2 shrink-0">
                      <img
                        src={offer.url}
                        alt={`${offer.name} logo`}
                        className="max-w-full max-h-full object-contain"
                        loading="lazy"
                      />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-[#0a1535]">
                        {offer.name}
                      </h3>

                      <span className="text-xs font-semibold text-emerald-600">
                        Loan Partner
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 font-medium">
                    Explore loan offers from {offer.name}.
                  </p>
                </div>

                {/* Middle Column: Loan Details */}
                <div className="grid grid-cols-2 gap-4 border-y lg:border-y-0 lg:border-x border-gray-100 py-4 lg:py-0 lg:px-8 flex-1">
                  <div>
                    <span className="text-xs text-gray-400 block font-medium mb-1">
                      Maximum Loan Amount
                    </span>

                    <span className="text-lg sm:text-xl font-extrabold text-[#0a1535]">
                      {offer.loanAmount}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-gray-400 block font-medium mb-1">
                      Interest Rate
                    </span>

                    <span className="text-sm sm:text-base font-bold text-emerald-600">
                      {offer.interestRate}
                    </span>
                  </div>
                </div>

                {/* Right Column: Apply Button */}
                <div className="lg:w-48 shrink-0">
                  <a
                    href={offer.utm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 hover:from-[#0a1535] hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 text-sm shadow-md hover:scale-[1.02] border border-white/10"
                  >
                    Get Cash Now →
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
