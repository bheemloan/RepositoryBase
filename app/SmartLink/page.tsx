"use client";

export default function SmartLink() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-4 py-8">
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-56 h-56 bg-blue-300/30 rounded-full blur-[90px]" />
      <div className="absolute bottom-10 right-10 w-56 h-56 bg-emerald-300/30 rounded-full blur-[90px]" />

      {/* Floating Shapes */}
      <div className="absolute top-[18%] left-[12%] w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-[#0a1535] shadow-xl rotate-12 animate-float" />
      <div className="absolute bottom-[18%] right-[12%] w-12 h-12 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-600 shadow-xl animate-float-delay" />
      <div className="absolute top-[25%] right-[18%] w-5 h-5 rounded-md bg-emerald-400 rotate-45 shadow-lg" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-2xl rounded-[28px] border border-white/80 bg-white/75 backdrop-blur-xl shadow-[0_20px_60px_rgba(10,21,53,0.13)] px-6 py-9 sm:px-12 sm:py-11 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-emerald-700">
            Something Big Is Coming
          </span>
        </div>

        {/* 3D Icon */}
        <div className="relative mx-auto mb-6 w-20 h-20">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0a1535] to-emerald-600 rotate-12 shadow-[0_12px_25px_rgba(10,21,53,0.25)]" />

          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#142b50] to-emerald-500 flex items-center justify-center border border-white/30">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-10 h-10 text-white"
            >
              <path
                d="M4 7.5L12 3L20 7.5V16.5L12 21L4 16.5V7.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M4.5 7.5L12 12L19.5 7.5M12 12V20.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <span className="absolute -top-2 -right-2 text-yellow-400 text-xl">
            ✦
          </span>
        </div>

        <p className="text-xs font-bold tracking-[0.3em] uppercase text-emerald-600 mb-2">
          SmartLink
        </p>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#0a1535]">
          Coming{" "}
          <span className="bg-gradient-to-r from-emerald-500 to-[#0a1535] bg-clip-text text-transparent">
            Soon...
          </span>
        </h1>

        <p className="max-w-md mx-auto mt-4 text-sm text-slate-500 leading-6">
          We are building something amazing for you. A smarter experience is on
          its way!
        </p>

        <div className="flex items-center justify-center gap-3 mt-6">
          <span className="h-[2px] w-10 bg-emerald-300 rounded-full" />
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="h-[2px] w-10 bg-emerald-300 rounded-full" />
        </div>

        <p className="mt-4 text-[10px] font-bold tracking-[0.2em] uppercase text-[#0a1535]/50">
          BheemLoan
        </p>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(12deg);
          }
          50% {
            transform: translateY(-15px) rotate(22deg);
          }
        }

        @keyframes floatDelay {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-18px);
          }
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: floatDelay 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float,
          .animate-float-delay {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
