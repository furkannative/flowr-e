"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiLightbulbLine,
  RiFlashlightLine,
  RiTimeLine,
  RiMoneyDollarCircleLine,
} from "@remixicon/react";

const recommendations = [
  {
    id: 1,
    title: "Automate email follow-ups in Sales pipeline",
    reason: "Sales team spends 120 hrs/mo on manual follow-ups with a 52% repetitive task ratio",
    expectedGain: "120 hrs/mo saved, $18,000/mo cost reduction",
    difficulty: "Low",
    estimatedROI: "4.2x",
    impact: "High",
  },
  {
    id: 2,
    title: "Implement automated invoice processing",
    reason: "Finance processes 840+ invoices manually each month with high error rates",
    expectedGain: "96 hrs/mo saved, $14,400/mo cost reduction",
    difficulty: "Medium",
    estimatedROI: "3.8x",
    impact: "High",
  },
  {
    id: 3,
    title: "Deploy AI-powered ticket routing for Support",
    reason: "68 hrs/mo spent on manual ticket classification and assignment",
    expectedGain: "84 hrs/mo saved, improved response time by 40%",
    difficulty: "Medium",
    estimatedROI: "3.2x",
    impact: "High",
  },
  {
    id: 4,
    title: "Automate report compilation across departments",
    reason: "Multiple departments spend cumulative 72 hrs/mo building recurring reports",
    expectedGain: "72 hrs/mo saved, real-time reporting capability",
    difficulty: "Low",
    estimatedROI: "2.8x",
    impact: "Medium",
  },
  {
    id: 5,
    title: "Set up lead scoring automation",
    reason: "Sales reps manually qualify leads, spending 64 hrs/mo on low-conversion activities",
    expectedGain: "64 hrs/mo saved, +22% conversion rate improvement",
    difficulty: "Medium",
    estimatedROI: "3.5x",
    impact: "High",
  },
  {
    id: 6,
    title: "Streamline employee onboarding workflow",
    reason: "HR spends 48 hrs/mo on repetitive onboarding paperwork and coordination",
    expectedGain: "48 hrs/mo saved, 60% faster onboarding",
    difficulty: "Low",
    estimatedROI: "2.4x",
    impact: "Medium",
  },
];

const difficultyColors: Record<string, string> = {
  "Low": "bg-green-50 text-green-700",
  "Medium": "bg-orange-50 text-orange-700",
  "High": "bg-red-50 text-red-700",
};

const impactColors: Record<string, string> = {
  "High": "text-green-600",
  "Medium": "text-blue-600",
  "Low": "text-gray-500",
};

export default function RecommendationsPage() {
  const { onMenuClick } = useSidebar();

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="border-stroke-soft-200 flex items-center justify-between border-b px-5 py-4 pl-4 lg:hidden">
        <Button.Root variant="neutral" mode="ghost" onClick={onMenuClick} className="size-8 cursor-pointer rounded-lg p-0">
          <Button.Icon as={RiMenu3Line} className="text-text-soft-400 size-5" />
        </Button.Root>
      </div>
      <div className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-8" style={{ scrollbarWidth: "none" }}>
        <div className="mx-auto w-full max-w-4xl">
          {/* Header */}
          <div className="mb-8 flex flex-col items-center gap-5 lg:mb-10 lg:items-start">
            <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
              <RiLightbulbLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Recommendation Center
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Actionable automation suggestions — turning analysis into business impact
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 rounded-xl border border-faded-lighter bg-green-50/30 p-5">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <RiTimeLine className="size-5 text-green-600 mx-auto mb-1.5" />
                <p className="text-text-strong-950 text-lg font-semibold">484 hrs/mo</p>
                <p className="text-text-soft-400 text-xs font-medium">Total Saveable Time</p>
              </div>
              <div className="text-center">
                <RiMoneyDollarCircleLine className="size-5 text-green-600 mx-auto mb-1.5" />
                <p className="text-text-strong-950 text-lg font-semibold">$72,600/mo</p>
                <p className="text-text-soft-400 text-xs font-medium">Potential Cost Savings</p>
              </div>
              <div className="text-center">
                <RiFlashlightLine className="size-5 text-green-600 mx-auto mb-1.5" />
                <p className="text-text-strong-950 text-lg font-semibold">3.3x</p>
                <p className="text-text-soft-400 text-xs font-medium">Avg. Expected ROI</p>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              Top Recommendations ({recommendations.length})
            </h2>
          </div>
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className="rounded-xl border border-faded-lighter p-5 transition-all hover:border-faded-base">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-50 text-green-700 text-xs font-bold shrink-0 mt-0.5">
                      {rec.id}
                    </span>
                    <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{rec.title}</h3>
                  </div>
                  <span className={`${impactColors[rec.impact]} text-xs font-semibold shrink-0 ml-2`}>
                    {rec.impact} Impact
                  </span>
                </div>

                <div className="ml-9">
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-3">{rec.reason}</p>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <RiFlashlightLine className="size-3.5 text-green-600" />
                      <span className="text-text-strong-950 text-xs font-medium">{rec.expectedGain}</span>
                    </div>
                    <div className="h-3 w-px bg-gray-200" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-text-soft-400 text-xs">Difficulty:</span>
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${difficultyColors[rec.difficulty]}`}>
                        {rec.difficulty}
                      </span>
                    </div>
                    <div className="h-3 w-px bg-gray-200" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-text-soft-400 text-xs">ROI:</span>
                      <span className="text-green-600 text-xs font-semibold">{rec.estimatedROI}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
