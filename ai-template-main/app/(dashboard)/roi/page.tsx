"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiMoneyDollarCircleLine,
  RiTimeLine,
  RiFlashlightLine,
  RiArrowUpSLine,
} from "@remixicon/react";

const topLevelMetrics = [
  { label: "Total Time Saved", value: "890 hrs/mo", trend: "+12%", icon: RiTimeLine, color: "text-green-600" },
  { label: "Total Cost Impact", value: "$184,000/mo", trend: "+8%", icon: RiMoneyDollarCircleLine, color: "text-green-600" },
  { label: "Automation ROI", value: "3.2x", trend: "+0.4", icon: RiFlashlightLine, color: "text-blue-600" },
  { label: "Opportunity Value", value: "$312,000/mo", trend: "+15%", icon: RiMoneyDollarCircleLine, color: "text-purple-600" },
];

const departmentROI = [
  { dept: "Engineering", timeSaved: "240 hrs", costSaved: "$48,000", roi: "4.1x", investment: "$11,700" },
  { dept: "Sales", timeSaved: "180 hrs", costSaved: "$36,000", roi: "3.6x", investment: "$10,000" },
  { dept: "Marketing", timeSaved: "140 hrs", costSaved: "$28,000", roi: "2.8x", investment: "$10,000" },
  { dept: "Support", timeSaved: "120 hrs", costSaved: "$24,000", roi: "3.0x", investment: "$8,000" },
  { dept: "Operations", timeSaved: "110 hrs", costSaved: "$22,000", roi: "2.5x", investment: "$8,800" },
  { dept: "HR", timeSaved: "60 hrs", costSaved: "$15,000", roi: "2.1x", investment: "$7,140" },
  { dept: "Finance", timeSaved: "40 hrs", costSaved: "$11,000", roi: "1.8x", investment: "$6,110" },
];

const investmentVsOutcome = [
  { label: "Automation Investment (Monthly)", value: "$61,750" },
  { label: "Cost Savings Generated", value: "$184,000" },
  { label: "Net Benefit", value: "$122,250" },
  { label: "Payback Period", value: "2.8 months" },
];

export default function ROIPage() {
  const { onMenuClick } = useSidebar();

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="border-stroke-soft-200 flex items-center justify-between border-b px-5 py-4 pl-4 lg:hidden">
        <Button.Root variant="neutral" mode="ghost" onClick={onMenuClick} className="size-8 cursor-pointer rounded-lg p-0">
          <Button.Icon as={RiMenu3Line} className="text-text-soft-400 size-5" />
        </Button.Root>
      </div>
      <div className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-8" style={{ scrollbarWidth: "none" }}>
        <div className="mx-auto w-full max-w-5xl">
          {/* Header */}
          <div className="mb-8 flex flex-col items-center gap-5 lg:mb-10 lg:items-start">
            <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
              <RiMoneyDollarCircleLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                ROI & Impact Dashboard
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Financial impact of automation across your organization
              </p>
            </div>
          </div>

          {/* Top Metrics */}
          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {topLevelMetrics.map((m) => {
              const IconComp = m.icon;
              return (
                <div key={m.label} className="rounded-xl border border-faded-lighter p-4">
                  <IconComp className={`size-5 mb-3 ${m.color}`} />
                  <p className="text-text-strong-950 text-lg font-semibold mb-0.5">{m.value}</p>
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-1">{m.label}</p>
                  <span className="flex items-center text-green-600 text-[10px] font-medium">
                    <RiArrowUpSLine className="size-3" />{m.trend}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Investment vs Outcome */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Investment vs Outcome</h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {investmentVsOutcome.map((item) => (
                <div key={item.label} className="rounded-xl border border-faded-lighter p-4 text-center">
                  <p className="text-text-strong-950 text-lg font-semibold">{item.value}</p>
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Department ROI */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">Department ROI</h2>
          </div>
          <div className="space-y-3">
            {departmentROI.map((d) => (
              <div key={d.dept} className="flex flex-col gap-2 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base lg:flex-row lg:items-center lg:gap-4">
                <div className="lg:w-32 shrink-0">
                  <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{d.dept}</p>
                </div>
                <div className="flex flex-wrap gap-4 flex-1">
                  <div className="min-w-[80px]">
                    <p className="text-green-600 text-sm font-semibold">{d.timeSaved}</p>
                    <p className="text-text-soft-400 text-[10px]">Time Saved</p>
                  </div>
                  <div className="min-w-[80px]">
                    <p className="text-green-600 text-sm font-semibold">{d.costSaved}</p>
                    <p className="text-text-soft-400 text-[10px]">Cost Saved</p>
                  </div>
                  <div className="min-w-[60px]">
                    <p className="text-blue-600 text-sm font-semibold">{d.roi}</p>
                    <p className="text-text-soft-400 text-[10px]">ROI</p>
                  </div>
                  <div className="min-w-[80px]">
                    <p className="text-text-sub-600 text-sm font-semibold">{d.investment}</p>
                    <p className="text-text-soft-400 text-[10px]">Investment</p>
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
