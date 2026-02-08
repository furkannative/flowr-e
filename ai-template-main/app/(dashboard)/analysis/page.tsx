"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiBarChartBoxLine,
  RiTimeLine,
} from "@remixicon/react";

const workDistribution = [
  { label: "Automated Work", value: 42, color: "bg-green-500" },
  { label: "Manual Work", value: 58, color: "bg-orange-400" },
];

const categories = [
  { label: "Communication", manual: 68, automated: 32, total: "480 hrs/mo" },
  { label: "Data Processing", manual: 45, automated: 55, total: "320 hrs/mo" },
  { label: "Coordination", manual: 72, automated: 28, total: "280 hrs/mo" },
  { label: "Execution", manual: 51, automated: 49, total: "560 hrs/mo" },
];

const metrics = [
  { label: "Repetitive Task Ratio", value: "38%", description: "Tasks that follow a repeatable pattern" },
  { label: "Meeting Load vs Execution", value: "35% / 65%", description: "Time in meetings vs productive execution" },
  { label: "Workflow Fragmentation", value: "High", description: "Frequency of context switching between tools" },
  { label: "Context Switching", value: "14x/day", description: "Average tool/app switches per person per day" },
];

const topManualTasks = [
  { task: "Email follow-ups", hours: "120 hrs/mo", dept: "Sales", automatable: true },
  { task: "Data entry from forms", hours: "96 hrs/mo", dept: "Operations", automatable: true },
  { task: "Report compilation", hours: "84 hrs/mo", dept: "Finance", automatable: true },
  { task: "Meeting scheduling", hours: "72 hrs/mo", dept: "All", automatable: true },
  { task: "Customer ticket routing", hours: "68 hrs/mo", dept: "Support", automatable: true },
  { task: "Invoice processing", hours: "64 hrs/mo", dept: "Finance", automatable: true },
  { task: "Social media posting", hours: "52 hrs/mo", dept: "Marketing", automatable: true },
  { task: "Onboarding paperwork", hours: "48 hrs/mo", dept: "HR", automatable: true },
];

export default function AnalysisPage() {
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
              <RiBarChartBoxLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Work Analysis
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Detailed breakdown of manual vs automated work distribution
              </p>
            </div>
          </div>

          {/* Work Distribution */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Work Distribution</h2>
            <div className="rounded-xl border border-faded-lighter p-5">
              <div className="flex h-8 w-full overflow-hidden rounded-full bg-gray-100 mb-3">
                {workDistribution.map((item) => (
                  <div key={item.label} className={`h-full ${item.color} flex items-center justify-center`} style={{ width: `${item.value}%` }}>
                    <span className="text-white text-xs font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                {workDistribution.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`size-2.5 rounded-full ${item.color}`} />
                    <span className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{item.label} ({item.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Work Categories */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Work Categories</h2>
            <div className="space-y-3">
              {categories.map((cat) => (
                <div key={cat.label} className="rounded-xl border border-faded-lighter p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{cat.label}</span>
                    <span className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{cat.total}</span>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full bg-green-500" style={{ width: `${cat.automated}%` }} />
                    <div className="h-full bg-orange-400" style={{ width: `${cat.manual}%` }} />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-[10px] text-green-600 font-medium">{cat.automated}% automated</span>
                    <span className="text-[10px] text-orange-500 font-medium">{cat.manual}% manual</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Key Metrics</h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-faded-lighter p-4">
                  <p className="text-text-strong-950 text-lg font-semibold mb-1">{m.value}</p>
                  <p className="text-text-strong-950 tracking-spacing-tiny-2 text-xs font-medium mb-0.5">{m.label}</p>
                  <p className="text-text-soft-400 text-[10px] font-medium">{m.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Manual Tasks */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Top Manual Tasks</h2>
            <div className="space-y-2">
              {topManualTasks.map((t, i) => (
                <div key={t.task} className="flex items-center gap-3 rounded-xl border border-faded-lighter p-3 transition-all hover:border-faded-base">
                  <span className="text-text-soft-400 text-xs font-medium w-5 shrink-0">#{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{t.task}</p>
                    <p className="text-text-soft-400 text-[10px] font-medium">{t.dept}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-1">
                      <RiTimeLine className="size-3.5 text-orange-500" />
                      <span className="text-text-strong-950 text-xs font-semibold">{t.hours}</span>
                    </div>
                    {t.automatable && (
                      <span className="inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700">
                        Automatable
                      </span>
                    )}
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
