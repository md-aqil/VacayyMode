"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center p-6 font-sans antialiased">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-8 text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#FFEDEA] text-[#690005] flex items-center justify-center text-2xl font-bold">
            !
          </div>
          <span className="px-3 py-1 rounded-full bg-[#FFEDEA] text-[#690005] text-xs font-semibold">
            Critical Recovery Mode
          </span>
          <h1 className="text-2xl font-bold text-[#0F172A]">VacayyMode encountered a critical error</h1>
          <p className="text-sm text-[#475569] leading-relaxed">
            Please reload the storefront. If you were mid-booking, check your confirmation via Find My Booking or call
            +66 0803002866.
          </p>
          {error.digest && <p className="text-xs text-[#475569]">Reference: {error.digest}</p>}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="px-6 py-2.5 rounded-full bg-[#FF5A36] text-white text-sm font-semibold hover:bg-[#E64825]"
            >
              Reload Storefront
            </button>
            <a
              href="/find-booking"
              className="px-6 py-2.5 rounded-full border border-[#004668] text-[#004668] text-sm font-semibold hover:bg-[#E6F2FF]"
            >
              Find My Booking
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
