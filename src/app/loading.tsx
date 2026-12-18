import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Hero Skeleton */}
      <div className="bg-gradient-to-r from-[#061326] via-[#082556] to-[#08387f] pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 space-y-4">
          <div className="h-6 w-56 rounded-full bg-white/15 animate-pulse" />
          <div className="h-10 w-96 max-w-full rounded-xl bg-white/20 animate-pulse" />
          <div className="h-1 w-16 rounded-full bg-[#eb1f22]" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
          <div className="h-7 w-72 rounded-lg bg-slate-200 animate-pulse" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-11/12 rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-4/5 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
