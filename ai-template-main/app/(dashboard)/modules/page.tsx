"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiMenu3Line,
  RiGridLine,
  RiDashboardLine,
  RiBarChartBoxLine,
  RiLightbulbLine,
  RiFileTextLine,
  RiArrowRightLine,
} from "@remixicon/react";

const modules = [
  {
    id: "dashboard",
    icon: RiDashboardLine,
    title: "Dashboard",
    subtitle: "Live Visibility",
    description: "Real-time overview of your company's automation coverage, manual work distribution, and efficiency metrics. Track automation maturity and health at a glance.",
    href: "/executive-dashboard",
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: "analysis",
    icon: RiBarChartBoxLine,
    title: "Analysis",
    subtitle: "Work Measurement",
    description: "Deep dive into work patterns, automation opportunities, and coverage gaps. Understand manual vs automated work distribution across your entire organization.",
    href: "/analysis",
    color: "bg-purple-50 text-purple-600",
  },
  {
    id: "recommendations",
    icon: RiLightbulbLine,
    title: "Recommendations",
    subtitle: "Action Suggestions",
    description: "Get actionable automation recommendations with expected ROI, implementation difficulty, and impact assessment. Turn insights into measurable business outcomes.",
    href: "/recommendations",
    color: "bg-orange-50 text-orange-600",
  },
  {
    id: "reports",
    icon: RiFileTextLine,
    title: "Reports",
    subtitle: "Executive Output",
    description: "Auto-generated executive reports with financial impact analysis, department breakdowns, strategic insights, and automation maturity assessments.",
    href: "/reports",
    color: "bg-green-50 text-green-600",
  },
];

export default function ModulesPage() {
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
              <RiGridLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Platform Modules
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Flowr consists of 4 core modules that work together to deliver automation intelligence.
              </p>
            </div>
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {modules.map((mod) => {
              const IconComp = mod.icon;
              return (
                <Link
                  key={mod.id}
                  href={mod.href}
                  className="group flex flex-col gap-4 rounded-xl border border-faded-lighter p-5 transition-all hover:border-faded-base hover:bg-bg-weak-50"
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${mod.color}`}>
                      <IconComp className="size-5" />
                    </div>
                    <RiArrowRightLine className="size-4 text-text-soft-400 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">
                        {mod.title}
                      </h3>
                      <span className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">
                        · {mod.subtitle}
                      </span>
                    </div>
                    <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
