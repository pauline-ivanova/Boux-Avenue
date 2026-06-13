"use client";

import { MousePointerClick, Link as LinkIcon } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function Pillar2Expansion() {
  return (
    <div className="space-y-3">
      <div>
        <SectionBadge section="Part 2" title="Strategic Pillars" pillar="Pillar 2" />
        <h2 className="type-title font-bold tracking-tight text-zinc-900" suppressHydrationWarning>Category Expansion</h2>
        <p className="mt-2 type-subtitle text-zinc-500">
          Scaling indexable paths to capture long-tail transactional demand.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Programmatic Landing Pages */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 p-4 bg-zinc-50 rounded-2xl border border-zinc-200 flex flex-col justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-zinc-200 rounded-xl">
                <MousePointerClick className="w-5 h-5 text-zinc-900" />
              </div>
              <h3 className="type-card-title font-semibold text-zinc-900" suppressHydrationWarning>Programmatic Landing Pages (PLPs)</h3>
            </div>
            
            <p className="type-body text-zinc-700 leading-snug mb-4" suppressHydrationWarning>
              Leveraging existing inventory to create indexable category opportunities based on validated search demand and available inventory.
            </p>

            <div className="pt-4 border-t border-zinc-200">
              <h4 className="type-body font-semibold text-zinc-900 mb-2" suppressHydrationWarning>High-Intent Query Architecture:</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-white border border-zinc-200 text-zinc-700 rounded-lg type-small shadow-sm font-medium">Style + Category</span>
                <span className="px-3 py-1.5 bg-white border border-zinc-200 text-zinc-700 rounded-lg type-small shadow-sm font-medium">Occasion + Product</span>
                <span className="px-3 py-1.5 bg-white border border-zinc-200 text-zinc-700 rounded-lg type-small shadow-sm font-medium">Material + Attribute</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Hub Strategy */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex-1 p-4 bg-zinc-50 rounded-2xl border border-zinc-200 flex flex-col justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md relative overflow-hidden">
            <div className="flex items-center gap-3 mb-3 relative z-10">
              <div className="p-2 bg-zinc-200 rounded-xl">
                <LinkIcon className="w-5 h-5 text-zinc-900" />
              </div>
              <h3 className="type-card-title font-semibold text-zinc-900" suppressHydrationWarning>Internal Link Equity Distribution</h3>
            </div>
            
            <p className="type-body text-zinc-700 leading-snug mb-4 relative z-10" suppressHydrationWarning>
              Establishing a strategic internal linking framework to flow authority from high-traffic informational hubs directly into transactional category pages.
            </p>

            <div className="pt-4 border-t border-zinc-200 relative z-10">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-1/3 type-small font-medium text-zinc-600">Bra Size Guides &amp; Fit Advice</div>
                  <div className="flex-1 h-px bg-zinc-300 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-zinc-400 rotate-45"></div>
                  </div>
                  <div className="w-1/3 type-small font-medium text-[#EE7B94]">Bra Categories</div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-1/3 type-small font-medium text-zinc-600">Bridal Advice</div>
                  <div className="flex-1 h-px bg-zinc-300 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-zinc-400 rotate-45"></div>
                  </div>
                  <div className="w-1/3 type-small font-medium text-[#EE7B94]">Bridal Lingerie</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-1/3 type-small font-medium text-zinc-600">Sleepwear Guides</div>
                  <div className="flex-1 h-px bg-zinc-300 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-zinc-400 rotate-45"></div>
                  </div>
                  <div className="w-1/3 type-small font-medium text-[#EE7B94]">Nightwear Categories</div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-1/3 type-small font-medium text-zinc-600">Valentine&apos;s Content</div>
                  <div className="flex-1 h-px bg-zinc-300 relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-zinc-400 rotate-45"></div>
                  </div>
                  <div className="w-1/3 type-small font-medium text-[#EE7B94]">Gifting Collections</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
