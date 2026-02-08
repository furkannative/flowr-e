"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiLineChartLine,
  RiArrowUpSLine,
  RiArrowDownSLine,
} from "@remixicon/react";

const trends = [
  {
    label: "Automation Coverage",
    current: "42%",
    previous: "36%",
    change: "+6%",
    up: true,
    monthly: [28, 30, 32, 33, 35, 36, 38, 39, 40, 41, 41, 42],
  },
  {
    label: "Efficiency Score",
    current: "57%",
    previous: "49%",
    change: "+8%",
    up: true,
    monthly: [38, 40, 42, 44, 45, 49, 50, 52, 53, 55, 56, 57],
  },
  {
    label: "Automation Opportunity",
    current: "31%",
    previous: "38%",
    change: "-7%",
    up: false,
    monthly: [45, 43, 42, 40, 39, 38, 37, 35, 34, 33, 32, 31],
  },
  {
    label: "ROI",
    current: "3.2x",
    previous: "2.6x",
    change: "+0.6",
    up: true,
    monthly: [1.8, 2.0, 2.1, 2.2, 2.3, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2],
  },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const departmentEvolution = [
  { dept: "Engineering", q1: 58, q2: 62, q3: 65, q4: 67, change: "+9%" },
  { dept: "Operations", q1: 42, q2: 45, q3: 48, q4: 51, change: "+9%" },
  { dept: "Support", q1: 38, q2: 40, q3: 42, q4: 45, change: "+7%" },
  { dept: "Finance", q1: 32, q2: 34, q3: 36, q4: 39, change: "+7%" },
  { dept: "Marketing", q1: 26, q2: 28, q3: 31, q4: 34, change: "+8%" },
  { dept: "Sales", q1: 21, q2: 23, q3: 25, q4: 28, change: "+7%" },
  { dept: "HR", q1: 16, q2: 18, q3: 20, q4: 22, change: "+6%" },
];

export default function TrendsPage() {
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
              <RiLineChartLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Trends & Progress
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Track automation progress and efficiency improvements over time
              </p>
            </div>
          </div>

          {/* Trend Cards */}
          <div className="mb-8 space-y-4">
            {trends.map((trend) => {
              const max = Math.max(...trend.monthly.map(Number));
              return (
                <div key={trend.label} className="rounded-xl border border-faded-lighter p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{trend.label}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-text-strong-950 text-xl font-semibold">{trend.current}</span>
                        <span className={`flex items-center text-xs font-medium ${trend.up ? "text-green-600" : "text-red-500"}`}>
                          {trend.up ? <RiArrowUpSLine className="size-3.5" /> : <RiArrowDownSLine className="size-3.5" />}
                          {trend.change}
                        </span>
                      </div>
                    </div>
                    <span className="text-text-soft-400 text-xs font-medium">vs {trend.previous} (prev.)</span>
                  </div>
                  {/* Simple bar chart */}
                  <div className="flex items-end gap-1 h-16">
                    {trend.monthly.map((val, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className={`w-full rounded-t ${i === trend.monthly.length - 1 ? "bg-green-500" : "bg-green-200"}`}
                          style={{ height: `${(Number(val) / max) * 100}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-1 mt-1.5">
                    {months.map((m) => (
                      <div key={m} className="flex-1 text-center">
                        <span className="text-text-soft-400 text-[8px]">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Department Evolution */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Department Evolution (Quarterly)</h2>
            <div className="space-y-3">
              {departmentEvolution.map((d) => (
                <div key={d.dept} className="flex items-center gap-4 rounded-xl border border-faded-lighter p-4">
                  <div className="w-24 shrink-0">
                    <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{d.dept}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    {[d.q1, d.q2, d.q3, d.q4].map((val, i) => (
                      <div key={i} className="flex-1">
                        <div className="h-2 w-full rounded-full bg-gray-100">
                          <div className={`h-full rounded-full ${i === 3 ? "bg-green-500" : "bg-green-200"}`} style={{ width: `${val}%` }} />
                        </div>
                        <p className="text-text-soft-400 text-[10px] mt-0.5 text-center">Q{i + 1}: {val}%</p>
                      </div>
                    ))}
                  </div>
                  <span className="text-green-600 text-xs font-semibold shrink-0">{d.change}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
