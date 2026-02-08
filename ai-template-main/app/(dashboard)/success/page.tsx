"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiFlagLine,
  RiCheckboxCircleLine,
  RiBarChartBoxLine,
  RiLightbulbLine,
  RiGroupLine,
  RiLineChartLine,
} from "@remixicon/react";

const successCriteria = [
  {
    icon: RiBarChartBoxLine,
    title: "Automation Visibility Achieved",
    description: "The company can see and understand its automation coverage, gaps, and maturity level across all departments.",
    metric: "100% department coverage in dashboard",
  },
  {
    icon: RiLightbulbLine,
    title: "Opportunities Made Visible",
    description: "Automation opportunities are identified, prioritized, and presented with clear ROI projections.",
    metric: "Top 10 opportunities identified with impact scores",
  },
  {
    icon: RiLineChartLine,
    title: "Measurable Efficiency Gains",
    description: "Quantifiable improvements in time savings, cost reduction, and operational efficiency are demonstrated.",
    metric: "≥15% efficiency improvement in first quarter",
  },
  {
    icon: RiGroupLine,
    title: "Executive Decisions Supported",
    description: "C-level executives use Flowr data to make informed automation investment and resource allocation decisions.",
    metric: "Executive reports used in quarterly strategy reviews",
  },
  {
    icon: RiCheckboxCircleLine,
    title: "Company Efficiency Improvement",
    description: "The organization experiences tangible productivity and efficiency improvements driven by data-informed automation.",
    metric: "Measured reduction in manual work hours",
  },
];

const phases = [
  { phase: "Phase 1", title: "Automation Visibility", description: "Establish baseline measurements. Deploy analysis across all departments. Generate first executive report.", timeline: "Month 1-2", status: "active" },
  { phase: "Phase 2", title: "Opportunity Detection", description: "Identify and prioritize automation opportunities. Calculate ROI for top candidates. Present recommendations.", timeline: "Month 3-4", status: "upcoming" },
  { phase: "Phase 3", title: "Actionable Recommendations", description: "Deliver implementation roadmaps. Track automation adoption. Measure initial impact.", timeline: "Month 5-6", status: "upcoming" },
  { phase: "Phase 4", title: "Predictive Intelligence", description: "Enable predictive automation insights. Self-optimizing recommendations. Continuous improvement loop.", timeline: "Month 7+", status: "upcoming" },
];

export default function SuccessPage() {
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
              <RiFlagLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Success Definition
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                How we measure whether Flowr is delivering value for your organization
              </p>
            </div>
          </div>

          {/* Success Criteria */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Success Criteria</h2>
            <div className="space-y-4">
              {successCriteria.map((item) => {
                const IconComp = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-faded-lighter p-5 transition-all hover:border-faded-base">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50">
                        <IconComp className="size-5 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-1">{item.title}</h3>
                        <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-2">{item.description}</p>
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1">
                          <RiCheckboxCircleLine className="size-3.5 text-green-600" />
                          <span className="text-green-700 text-[10px] font-medium">{item.metric}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Product Roadmap */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Product Roadmap</h2>
            <div className="space-y-3">
              {phases.map((p, i) => (
                <div key={p.phase} className={`rounded-xl border p-5 ${p.status === "active" ? "border-green-300 bg-green-50/30" : "border-faded-lighter"}`}>
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${p.status === "active" ? "bg-green-600 text-white" : "bg-gray-100 text-text-soft-400"}`}>
                        {i + 1}
                      </div>
                      {i < phases.length - 1 && (
                        <div className={`w-0.5 h-8 mt-1 ${p.status === "active" ? "bg-green-300" : "bg-gray-200"}`} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">{p.phase}</span>
                        <span className="text-text-soft-400 text-xs">· {p.timeline}</span>
                        {p.status === "active" && (
                          <span className="inline-flex rounded-full bg-green-600 px-2 py-0.5 text-[10px] font-medium text-white">Active</span>
                        )}
                      </div>
                      <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-1">{p.title}</h3>
                      <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{p.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
