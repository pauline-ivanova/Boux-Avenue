"use client";

import { ShieldCheck, TrendingUp, MapPin, MousePointerClick } from "lucide-react";

const pillars = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "1. Technical\nFoundation",
    description: "Resolving crawlability issues and establishing a robust site architecture.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "2. Category\nExpansion",
    description: "Programmatically scaling indexable paths to capture long-tail demand.",
  },
  {
    icon: <MousePointerClick className="w-6 h-6" />,
    title: "3. Conversion\nOptimisation",
    description: "Removing friction from the user journey to maximise revenue per session.",
  },
];

export function FourPillars() {
  return (
    <div className="space-y-3">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>Strategic Pillars</h2>
        <p className="mt-2 type-subtitle text-zinc-500 leading-relaxed" suppressHydrationWarning>
          A structured methodology to secure the technical base, expand market share, and drive commercial performance in the UK.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {pillars.map((pillar, idx) => (
          <div key={idx} className="flex flex-col gap-2 p-3 border border-zinc-200 rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group h-full">
            <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900 transition-colors duration-300 group-hover:bg-[#EE7B94]/10 group-hover:text-[#EE7B94]">
              {pillar.icon}
            </div>
            <div>
              <h3 className="type-card-title font-semibold text-zinc-900 whitespace-pre-line" suppressHydrationWarning>{pillar.title}</h3>
              <p className="mt-1 type-small text-zinc-500 leading-snug" suppressHydrationWarning>
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
