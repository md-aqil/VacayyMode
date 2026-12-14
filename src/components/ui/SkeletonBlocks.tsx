import React from "react";

function PulseBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200/80 ${className}`} />;
}

/** Shimmer skeleton matching /hotels/search two-column layout. */
export function SearchSkeleton() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <div className="h-20 bg-deep-ocean-teal/90" />
      <div className="bg-surface border-b border-ice-border py-md">
        <div className="editorial-container mx-auto grid grid-cols-1 md:grid-cols-12 gap-sm">
          <PulseBlock className="md:col-span-4 h-12" />
          <PulseBlock className="md:col-span-3 h-12" />
          <PulseBlock className="md:col-span-3 h-12" />
          <PulseBlock className="md:col-span-2 h-12 rounded-full" />
        </div>
      </div>
      <div className="flex-1 editorial-container mx-auto py-xl grid grid-cols-1 lg:grid-cols-12 gap-xl">
        <aside className="lg:col-span-3 flex flex-col gap-md">
          <PulseBlock className="h-36 rounded-md" />
          <PulseBlock className="h-96 rounded-md" />
        </aside>
        <div className="lg:col-span-9 flex flex-col gap-lg">
          <div className="flex items-center justify-between gap-md">
            <PulseBlock className="h-8 w-64" />
            <PulseBlock className="h-9 w-44 rounded-full" />
          </div>
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-surface rounded-md border border-ice-border p-md grid grid-cols-1 md:grid-cols-12 gap-lg">
              <PulseBlock className="md:col-span-4 h-52" />
              <div className="md:col-span-8 flex flex-col justify-between gap-md">
                <div className="flex flex-col gap-sm">
                  <PulseBlock className="h-6 w-2/3" />
                  <PulseBlock className="h-4 w-1/2" />
                  <PulseBlock className="h-16 w-full" />
                </div>
                <div className="flex items-center justify-between pt-sm border-t border-ice-border">
                  <PulseBlock className="h-8 w-36" />
                  <PulseBlock className="h-10 w-36 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Shimmer skeleton matching /hotels/[hotelCode] gallery + room cards. */
export function HotelDetailSkeleton() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <div className="h-20 bg-deep-ocean-teal/90" />
      <div className="flex-1 editorial-container mx-auto py-xl flex flex-col gap-xl">
        <div className="flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <PulseBlock className="h-8 w-80" />
            <PulseBlock className="h-4 w-64" />
          </div>
          <PulseBlock className="h-10 w-44 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-sm h-[360px]">
          <PulseBlock className="md:col-span-2 md:row-span-2 h-full" />
          <PulseBlock className="h-full" />
          <PulseBlock className="h-full" />
          <PulseBlock className="h-full" />
          <PulseBlock className="h-full" />
        </div>
        <div className="flex flex-col gap-md">
          <PulseBlock className="h-10 w-72" />
          {[1, 2].map((i) => (
            <PulseBlock key={i} className="h-44 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Shimmer skeleton matching /packages filter bar + 3-column grid. */
export function PackagesSkeleton() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <div className="h-64 bg-deep-ocean-teal/90" />
      <div className="flex-1 editorial-container mx-auto py-2xl flex flex-col gap-xl">
        <div className="flex items-center justify-between">
          <PulseBlock className="h-8 w-60" />
          <PulseBlock className="h-5 w-28" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-surface rounded-md border border-ice-border overflow-hidden">
              <PulseBlock className="h-48 w-full rounded-none" />
              <div className="p-lg flex flex-col gap-md">
                <PulseBlock className="h-6 w-3/4" />
                <PulseBlock className="h-14 w-full" />
                <PulseBlock className="h-10 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Shimmer skeleton matching /checkout two-column secure layout. */
export function CheckoutSkeleton() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <div className="h-28 bg-surface border-b border-ice-border" />
      <div className="flex-1 checkout-container mx-auto py-xl grid grid-cols-1 lg:grid-cols-12 gap-xl">
        <div className="lg:col-span-8 flex flex-col gap-lg">
          <PulseBlock className="h-32 w-full" />
          <PulseBlock className="h-56 w-full" />
          <PulseBlock className="h-64 w-full" />
        </div>
        <div className="lg:col-span-4">
          <PulseBlock className="h-96 w-full" />
        </div>
      </div>
    </div>
  );
}
