"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiBarChartBoxLine,
  RiArrowUpSLine,
} from "@remixicon/react";

const maturityLevels = [
  { level: 1, name: "Beginner", range: "0-20%", description: "Minimal automation, mostly manual processes" },
  { level: 2, name: "Basic", range: "21-40%", description: "Some automation in place, ad-hoc approach" },
  { level: 3, name: "Intermediate", range: "41-60%", description: "Structured automation strategy, growing coverage" },
  { level: 4, name: "Advanced", range: "61-80%", description: "Comprehensive automation, data-driven approach" },
  { level: 5, name: "Leader", range: "81-100%", description: "Full automation maturity, predictive intelligence" },
];

const currentLevel = 2.4;

const departmentMaturity = [
  { dept: "Engineering", score: 3.8, level: "Advanced", trend: "+0.4" },
  { dept: "Operations", score: 2.9, level: "Intermediate", trend: "+0.3" },
  { dept: "Support", score: 2.6, level: "Intermediate", trend: "+0.2" },
  { dept: "Finance", score: 2.2, level: "Basic", trend: "+0.1" },
  { dept: "Marketing", score: 1.9, level: "Basic", trend: "+0.3" },
  { dept: "Sales", score: 1.6, level: "Beginner", trend: "+0.2" },
  { dept: "HR", score: 1.3, level: "Beginner", trend: "+0.1" },
];

const improvements = [
  "Establish automation governance framework across all departments",
  "Implement centralized automation platform for consistency",
  "Create department-specific automation roadmaps with clear milestones",
  "Invest in automation training and enablement programs",
  "Set up automation metrics dashboard for continuous monitoring",
  "Prioritize high-impact, low-effort automation opportunities first",
];

const roadmap = [
  { phase: "Phase 1", title: "Foundation", timeline: "Q1 2026", goals: "Automation visibility, baseline metrics" },
  { phase: "Phase 2", title: "Optimization", timeline: "Q2 2026", goals: "Close top 5 automation gaps, 15% efficiency improvement" },
  { phase: "Phase 3", title: "Scale", timeline: "Q3-Q4 2026", goals: "Cross-department automation, 30% efficiency improvement" },
  { phase: "Phase 4", title: "Intelligence", timeline: "2027", goals: "Predictive automation, self-optimizing workflows" },
];

export default function MaturityPage() {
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
              <RiBarChartBoxLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Automation Maturity Report
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Assess your organization&apos;s automation maturity and growth roadmap
              </p>
            </div>
          </div>

          {/* Current Level */}
          <div className="mb-8 rounded-xl border border-faded-lighter p-6">
            <div className="text-center mb-4">
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-1">Company Maturity Score</p>
              <p className="text-green-600 text-4xl font-bold">{currentLevel}/5</p>
              <p className="text-text-sub-600 tracking-spacing-tiny-2 text-sm font-medium mt-1">Basic Level</p>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-gray-100">
              <div className="h-full rounded-full bg-gradient-to-r from-green-400 to-green-600 transition-all" style={{ width: `${(currentLevel / 5) * 100}%` }} />
            </div>
            <div className="flex justify-between mt-2">
              {maturityLevels.map((l) => (
                <span key={l.level} className={`text-[10px] font-medium ${l.level <= Math.floor(currentLevel) ? "text-green-600" : "text-text-soft-400"}`}>
                  {l.name}
                </span>
              ))}
            </div>
          </div>

          {/* Maturity Levels */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Maturity Levels</h2>
            <div className="space-y-2">
              {maturityLevels.map((l) => (
                <div key={l.level} className={`flex items-center gap-3 rounded-xl border p-3 ${l.level === Math.ceil(currentLevel) ? "border-green-300 bg-green-50/30" : "border-faded-lighter"}`}>
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${l.level <= Math.floor(currentLevel) ? "bg-green-600 text-white" : "bg-gray-100 text-text-soft-400"}`}>
                    {l.level}
                  </span>
                  <div className="flex-1">
                    <p className="text-text-strong-950 text-sm font-medium">{l.name} <span className="text-text-soft-400 text-xs">({l.range})</span></p>
                    <p className="text-text-soft-400 text-xs">{l.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Department Maturity */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Department Maturity</h2>
            <div className="space-y-3">
              {departmentMaturity.map((d) => (
                <div key={d.dept} className="flex items-center gap-4 rounded-xl border border-faded-lighter p-4">
                  <div className="w-24 shrink-0">
                    <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{d.dept}</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-100">
                      <div className="h-full rounded-full bg-green-500" style={{ width: `${(d.score / 5) * 100}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-text-strong-950 text-sm font-semibold w-8">{d.score}</span>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      d.level === "Advanced" ? "bg-green-50 text-green-700" :
                      d.level === "Intermediate" ? "bg-blue-50 text-blue-700" :
                      d.level === "Basic" ? "bg-orange-50 text-orange-700" :
                      "bg-red-50 text-red-700"
                    }`}>{d.level}</span>
                    <span className="flex items-center text-green-600 text-xs font-medium">
                      <RiArrowUpSLine className="size-3" />{d.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Improvement Areas */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Improvement Areas</h2>
            <div className="space-y-2">
              {improvements.map((item, i) => (
                <div key={i} className="flex items-start gap-3 rounded-xl border border-faded-lighter p-3">
                  <span className="text-green-600 text-xs font-bold mt-0.5">{i + 1}</span>
                  <p className="text-text-sub-600 tracking-spacing-tiny-2 text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Progress Roadmap</h2>
            <div className="space-y-3">
              {roadmap.map((r) => (
                <div key={r.phase} className="flex items-start gap-4 rounded-xl border border-faded-lighter p-4">
                  <div className="shrink-0">
                    <span className="inline-flex rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">{r.phase}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-text-strong-950 text-sm font-medium">{r.title}</p>
                      <span className="text-text-soft-400 text-xs">· {r.timeline}</span>
                    </div>
                    <p className="text-text-soft-400 text-xs">{r.goals}</p>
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
