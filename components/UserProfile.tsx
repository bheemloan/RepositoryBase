"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getUserData } from "@/components/ApiService/userApiServices";
import { useRouter } from "next/navigation";

export default function UserProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfileData() {
      const phone = Cookies.get("phone");
      const token = Cookies.get("token");

      if (!phone || !token) {
        router.push("/");
        return;
      }

      try {
        setLoading(true);
        const response = await getUserData(phone);
        console.log("API Full Response:", response);

        if (response && response.success) {
          setUserData(response.data);
        } else if (response) {
          setUserData(response);
        } else {
          setError("User data nahi mila.");
        }
      } catch (err) {
        console.error("Profile API Error:", err);
        setError("Data load karne mein error aaya.");
      } finally {
        setLoading(false);
      }
    }

    loadProfileData();
  }, [router]);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-slate-600">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !userData) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center max-w-sm w-full shadow-lg">
          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
            ⚠️
          </div>
          <p className="text-red-600 text-sm font-medium mb-4">
            {error || "User data available nahi hai."}
          </p>
          <button
            onClick={() => router.push("/")}
            className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-xl text-xs hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-600/20"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-10 px-4 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Profile Card */}
        <div className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10">
            {/* User Avatar */}
            <div className="w-20 h-20 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-3xl shadow-md shadow-emerald-600/20 shrink-0 border-2 border-emerald-100">
              {userData.name ? userData.name.charAt(0).toUpperCase() : "U"}
            </div>

            {/* Profile Header Details */}
            <div className="text-center sm:text-left space-y-1.5 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-slate-900 capitalize">
                  {userData.name || "N/A"}
                </h2>
                <span className="inline-block bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full w-max mx-auto sm:mx-0">
                  {userData.employment || "Verified User"}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  📞 {userData.phone || "N/A"}
                </span>
                <span className="flex items-center gap-1">
                  ✉️ {userData.email || "N/A"}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 pt-1">
                Member since:{" "}
                {userData.createdAt
                  ? new Date(userData.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Personal Information */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Personal Information
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Full Name</span>
                <span className="font-semibold text-slate-800 capitalize">
                  {userData.name || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50">
                <span className="text-slate-500">Gender</span>
                <span className="font-semibold text-slate-800">
                  {userData.gender || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50">
                <span className="text-slate-500">Date of Birth</span>
                <span className="font-semibold text-slate-800">
                  {userData.dob || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50">
                <span className="text-slate-500">PAN Card Number</span>
                <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                  {userData.pan || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. Location & Address */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Location & Address
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">City</span>
                <span className="font-semibold text-slate-800">
                  {userData.city || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50">
                <span className="text-slate-500">State</span>
                <span className="font-semibold text-slate-800">
                  {userData.state || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50">
                <span className="text-slate-500">Pincode</span>
                <span className="font-semibold text-slate-800">
                  {userData.pincode || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50">
                <span className="text-slate-500">Country</span>
                <span className="font-semibold text-slate-800">India</span>
              </div>
            </div>
          </div>

          {/* 3. Financial & Employment Profile */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm md:col-span-2">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Financial & Employment Profile
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Employment Type</span>
                <span className="font-semibold text-slate-800">
                  {userData.employment || "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Annual Income</span>
                <span className="font-bold text-emerald-600">
                  {userData.income
                    ? `₹${Number(userData.income).toLocaleString("en-IN")}`
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50 sm:border-t-0">
                <span className="text-slate-500">Account Status</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Active
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-slate-50 sm:border-t-0">
                <span className="text-slate-500">E-Form Filled</span>
                <span
                  className={`font-semibold px-2 py-0.5 rounded text-[11px] ${userData.eformFilled ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}
                >
                  {userData.eformFilled ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
