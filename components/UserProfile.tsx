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

        // API response structure ke mutabiq data set karna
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a1535] text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs text-slate-300">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div className="min-h-screen bg-[#0a1535] text-white flex items-center justify-center p-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center max-w-sm w-full">
          <p className="text-red-400 text-xs mb-4">
            {error || "User data available nahi hai."}
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-emerald-400 text-[#0a1535] font-bold px-4 py-2 rounded-xl text-xs hover:bg-emerald-300 transition"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1535] via-[#0a2a4a] to-emerald-950 text-white py-10 px-4 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="relative overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-[#0a1535] flex items-center justify-center font-bold text-3xl shadow-lg shrink-0">
              {userData.name ? userData.name.charAt(0).toUpperCase() : "U"}
            </div>

            <div className="text-center sm:text-left space-y-1 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-white capitalize">
                  {userData.name || "N/A"}
                </h2>
                <span className="inline-block bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold px-3 py-1 rounded-full w-max mx-auto sm:mx-0">
                  {userData.employment || "Verified User"}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                📞 {userData.phone || "N/A"} | ✉️ {userData.email || "N/A"}
              </p>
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

        {/* Grid Sections for Full Data */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Personal Information */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 shadow-lg backdrop-blur-md">
            <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-widest border-b border-white/10 pb-2">
              Personal Information
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Full Name</span>
                <span className="font-semibold text-white capitalize">
                  {userData.name || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Gender</span>
                <span className="font-semibold text-white">
                  {userData.gender || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date of Birth</span>
                <span className="font-semibold text-white">
                  {userData.dob || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PAN Card Number</span>
                <span className="font-mono font-semibold text-emerald-300 tracking-wider">
                  {userData.pan || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. Address & Location */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 shadow-lg backdrop-blur-md">
            <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-widest border-b border-white/10 pb-2">
              Location & Address
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">City</span>
                <span className="font-semibold text-white">
                  {userData.city || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">State</span>
                <span className="font-semibold text-white">
                  {userData.state || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pincode</span>
                <span className="font-semibold text-white">
                  {userData.pincode || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Country</span>
                <span className="font-semibold text-white">India</span>
              </div>
            </div>
          </div>

          {/* 3. Employment & Financial Details */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 shadow-lg backdrop-blur-md md:col-span-2">
            <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-widest border-b border-white/10 pb-2">
              Financial & Employment Profile
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Employment Type</span>
                <span className="font-semibold text-white">
                  {userData.employment || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Annual Income</span>
                <span className="font-semibold text-emerald-300">
                  {userData.income
                    ? `₹${Number(userData.income).toLocaleString("en-IN")}`
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account Status</span>
                <span className="font-semibold text-emerald-400">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">E-Form Filled</span>
                <span className="font-semibold text-white">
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
