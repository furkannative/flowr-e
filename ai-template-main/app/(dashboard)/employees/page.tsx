"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiUserLine,
  RiRobot2Line,
  RiTimeLine,
} from "@remixicon/react";

const employees = [
  { name: "Sarah Chen", dept: "Engineering", automationScore: 78, manualHours: 32, opportunityHours: 12, repetitiveRatio: 18, pattern: "Builder", readiness: "High" },
  { name: "Marcus Johnson", dept: "Sales", automationScore: 34, manualHours: 128, opportunityHours: 64, repetitiveRatio: 52, pattern: "Manual-heavy", readiness: "Medium" },
  { name: "Emily Rodriguez", dept: "Marketing", automationScore: 45, manualHours: 96, opportunityHours: 48, repetitiveRatio: 38, pattern: "Operator", readiness: "Medium" },
  { name: "David Kim", dept: "Support", automationScore: 56, manualHours: 72, opportunityHours: 28, repetitiveRatio: 30, pattern: "Operator", readiness: "High" },
  { name: "Lisa Thompson", dept: "HR", automationScore: 22, manualHours: 144, opportunityHours: 84, repetitiveRatio: 62, pattern: "Manual-heavy", readiness: "Low" },
  { name: "James Wilson", dept: "Operations", automationScore: 61, manualHours: 56, opportunityHours: 20, repetitiveRatio: 24, pattern: "Builder", readiness: "High" },
  { name: "Anna Martinez", dept: "Finance", automationScore: 38, manualHours: 108, opportunityHours: 52, repetitiveRatio: 44, pattern: "Operator", readiness: "Medium" },
  { name: "Robert Taylor", dept: "Engineering", automationScore: 82, manualHours: 24, opportunityHours: 8, repetitiveRatio: 12, pattern: "Builder", readiness: "High" },
  { name: "Nina Patel", dept: "Marketing", automationScore: 29, manualHours: 132, opportunityHours: 68, repetitiveRatio: 56, pattern: "Manual-heavy", readiness: "Low" },
  { name: "Tom Baker", dept: "Sales", automationScore: 41, manualHours: 104, opportunityHours: 52, repetitiveRatio: 42, pattern: "Operator", readiness: "Medium" },
];

const patternColors: Record<string, string> = {
  "Builder": "bg-green-50 text-green-700",
  "Operator": "bg-blue-50 text-blue-700",
  "Manual-heavy": "bg-red-50 text-red-700",
};

const readinessColors: Record<string, string> = {
  "High": "text-green-600",
  "Medium": "text-orange-500",
  "Low": "text-red-500",
};

export default function EmployeesPage() {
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
              <RiUserLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Employee View
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Micro-level efficiency visibility for each team member
              </p>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiRobot2Line className="size-5 text-green-600 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">48.6</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Avg. Automation Score</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiTimeLine className="size-5 text-orange-500 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">89.6 hrs</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Avg. Manual Workload</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiTimeLine className="size-5 text-blue-600 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">43.6 hrs</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Avg. Opportunity</p>
            </div>
          </div>

          {/* Employee List */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              All Employees ({employees.length})
            </h2>
          </div>
          <div className="space-y-3">
            {employees.map((emp) => (
              <div key={emp.name} className="flex flex-col gap-3 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base lg:flex-row lg:items-center lg:gap-4">
                <div className="flex items-center gap-3 lg:w-48 shrink-0">
                  <div className="flex size-8 items-center justify-center rounded-full bg-gray-100">
                    <span className="text-text-sub-600 text-xs font-medium">{emp.name.split(" ").map(n => n[0]).join("")}</span>
                  </div>
                  <div>
                    <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{emp.name}</p>
                    <p className="text-text-soft-400 text-[10px] font-medium">{emp.dept}</p>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-green-500" style={{ width: `${emp.automationScore}%` }} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 lg:gap-4 shrink-0">
                  <div className="text-center min-w-[60px]">
                    <p className="text-text-strong-950 text-xs font-semibold">{emp.automationScore}%</p>
                    <p className="text-text-soft-400 text-[10px]">Auto Score</p>
                  </div>
                  <div className="text-center min-w-[60px]">
                    <p className="text-orange-500 text-xs font-semibold">{emp.manualHours}h</p>
                    <p className="text-text-soft-400 text-[10px]">Manual</p>
                  </div>
                  <div className="text-center min-w-[60px]">
                    <p className="text-blue-600 text-xs font-semibold">{emp.opportunityHours}h</p>
                    <p className="text-text-soft-400 text-[10px]">Opp.</p>
                  </div>
                  <div className="text-center min-w-[60px]">
                    <p className="text-text-strong-950 text-xs font-semibold">{emp.repetitiveRatio}%</p>
                    <p className="text-text-soft-400 text-[10px]">Repetitive</p>
                  </div>
                  <div className="text-center min-w-[60px]">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${patternColors[emp.pattern]}`}>
                      {emp.pattern}
                    </span>
                  </div>
                  <div className="text-center min-w-[50px]">
                    <p className={`text-xs font-semibold ${readinessColors[emp.readiness]}`}>{emp.readiness}</p>
                    <p className="text-text-soft-400 text-[10px]">Readiness</p>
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
