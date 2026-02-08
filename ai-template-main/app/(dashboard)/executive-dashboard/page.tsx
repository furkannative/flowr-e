"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiMenu3Line,
  RiDashboardLine,
  RiArrowUpSLine,
  RiArrowDownSLine,
  RiAlarmWarningLine,
  RiTimeLine,
  RiMoneyDollarCircleLine,
  RiFlashlightLine,
  RiArrowRightSLine,
} from "@remixicon/react";

const overviewStats = [
  { label: "Automation Coverage", value: "42%", trend: "+3.2%", up: true, color: "text-green-600" },
  { label: "Manual Work", value: "58%", trend: "-3.2%", up: false, color: "text-orange-600" },
  { label: "Automation Opportunity", value: "31%", trend: "+1.8%", up: true, color: "text-blue-600" },
  { label: "Maturity Score", value: "2.4/5", trend: "+0.3", up: true, color: "text-purple-600" },
];

const efficiencySnapshot = [
  { label: "Est. Time Wasted", value: "1,240 hrs/mo", icon: RiTimeLine, color: "text-red-500" },
  { label: "Est. Time Saved", value: "890 hrs/mo", icon: RiTimeLine, color: "text-green-600" },
  { label: "Est. Cost Impact", value: "$184,000/mo", icon: RiMoneyDollarCircleLine, color: "text-orange-600" },
  { label: "Automation ROI", value: "3.2x", icon: RiFlashlightLine, color: "text-blue-600" },
];

const automationHealth = [
  { label: "Broken Automations", value: 3, status: "critical" },
  { label: "Low Efficiency", value: 7, status: "warning" },
  { label: "High Impact Areas", value: 12, status: "info" },
];

const departmentSummary = [
  { name: "Engineering", automation: 67, manual: 33, opportunity: 18 },
  { name: "Marketing", automation: 34, manual: 66, opportunity: 42 },
  { name: "Sales", automation: 28, manual: 72, opportunity: 48 },
  { name: "Support", automation: 45, manual: 55, opportunity: 29 },
  { name: "HR", automation: 22, manual: 78, opportunity: 51 },
  { name: "Operations", automation: 51, manual: 49, opportunity: 24 },
];

export default function ExecutiveDashboardPage() {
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
              <RiDashboardLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Executive Dashboard
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Company-wide automation visibility · Last 30 days
              </p>
            </div>
          </div>

          {/* Company Overview */}
          <div className="mb-6">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">
              Company Overview
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-8 lg:grid-cols-4">
            {overviewStats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-faded-lighter p-4">
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-2">
                  {stat.label}
                </p>
                <div className="flex items-end gap-2">
                  <span className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</span>
                  <span className={`flex items-center text-xs font-medium mb-1 ${stat.up ? "text-green-600" : "text-red-500"}`}>
                    {stat.up ? <RiArrowUpSLine className="size-3.5" /> : <RiArrowDownSLine className="size-3.5" />}
                    {stat.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Efficiency Snapshot */}
          <div className="mb-6">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">
              Efficiency Snapshot
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-8 lg:grid-cols-4">
            {efficiencySnapshot.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.label} className="rounded-xl border border-faded-lighter p-4">
                  <IconComp className={`size-5 mb-3 ${item.color}`} />
                  <p className="text-text-strong-950 text-lg font-semibold mb-0.5">{item.value}</p>
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{item.label}</p>
                </div>
              );
            })}
          </div>

          {/* Automation Health */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
                Automation Health
              </h2>
              <Link href="/health" className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium hover:text-text-sub-600 flex items-center gap-0.5">
                View all <RiArrowRightSLine className="size-3.5" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 mb-8 md:grid-cols-3">
            {automationHealth.map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-xl border border-faded-lighter p-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  item.status === "critical" ? "bg-red-50" : item.status === "warning" ? "bg-orange-50" : "bg-blue-50"
                }`}>
                  <RiAlarmWarningLine className={`size-5 ${
                    item.status === "critical" ? "text-red-500" : item.status === "warning" ? "text-orange-500" : "text-blue-500"
                  }`} />
                </div>
                <div>
                  <p className="text-text-strong-950 text-lg font-semibold">{item.value}</p>
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Department Summary */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
                Department Summary
              </h2>
              <Link href="/departments" className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium hover:text-text-sub-600 flex items-center gap-0.5">
                Details <RiArrowRightSLine className="size-3.5" />
              </Link>
            </div>
          </div>
          <div className="space-y-3">
            {departmentSummary.map((dept) => (
              <div key={dept.name} className="flex items-center gap-4 rounded-xl border border-faded-lighter p-4">
                <div className="w-24 shrink-0">
                  <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{dept.name}</p>
                </div>
                <div className="flex-1">
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${dept.automation}%` }} />
                    <div className="h-full bg-orange-400 transition-all" style={{ width: `${dept.manual}%` }} />
                  </div>
                </div>
                <div className="flex gap-4 shrink-0">
                  <div className="text-center">
                    <p className="text-text-strong-950 text-xs font-semibold">{dept.automation}%</p>
                    <p className="text-text-soft-400 text-[10px]">Auto</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-strong-950 text-xs font-semibold">{dept.manual}%</p>
                    <p className="text-text-soft-400 text-[10px]">Manual</p>
                  </div>
                  <div className="text-center">
                    <p className="text-blue-600 text-xs font-semibold">{dept.opportunity}%</p>
                    <p className="text-text-soft-400 text-[10px]">Opp.</p>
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
