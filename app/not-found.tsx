import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#f0fdfa] via-white to-[#e8f0fe] px-4 py-16">
      {/* Background Decorations */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* 404 Number */}
        <div className="relative mb-6">
          <h1 className="text-[130px] sm:text-[180px] font-extrabold leading-none tracking-tight bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-600 bg-clip-text text-transparent">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="mt-5 rounded-full border border-emerald-300/50 bg-white/90 px-4 py-2 text-xs sm:text-sm font-bold tracking-[0.25em] text-emerald-700 shadow-lg">
              PAGE NOT FOUND
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="mb-4 text-2xl sm:text-4xl font-bold text-[#0a1535]">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="mx-auto mb-8 max-w-lg text-sm sm:text-base leading-7 text-slate-600">
          BheemLoan mein jis page ko aap dhoondh rahe hain, woh shayad move ho
          gaya hai ya available nahi hai. Chaliye, aapko wapas sahi jagah le
          chalte hain!
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0a1535] via-[#0a2a4a] to-emerald-800 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 10.5 12 3l9 7.5M5 9v11h14V9M9 20v-6h6v6"
              />
            </svg>
            Back to Home
          </Link>

          <Link
            href="/Contact"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#0a2a4a]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#0a1535] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:text-emerald-700 hover:shadow-lg"
          >
            Contact Support
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M7 17 17 7M7 7h10v10"
              />
            </svg>
          </Link>
        </div>

        {/* Footer Text */}
        <div className="mt-12 border-t border-slate-200 pt-6">
          <p className="text-sm font-semibold tracking-wide">
            <span className="text-[#0a1535]">Bheem</span>
            <span className="text-emerald-600">Loan</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Better Loans. Brighter Futures.
          </p>
        </div>
      </div>
    </main>
  );
}
