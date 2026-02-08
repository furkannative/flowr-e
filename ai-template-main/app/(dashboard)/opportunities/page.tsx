"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiLightbulbLine,
  RiTimeLine,
  RiFlashlightLine,
  RiArrowUpSLine,
} from "@remixicon/react";

const opportunities = [
  { id: 1, task: "Email follow-up automation", dept: "Sales", score: 94, timeSaved: "120 hrs/mo", efficiencyGain: "+32%", priority: "Critical", impact: "High" },
  { id: 2, task: "Invoice processing workflow", dept: "Finance", score: 89, timeSaved: "96 hrs/mo", efficiencyGain: "+28%", priority: "Critical", impact: "High" },
  { id: 3, task: "Customer ticket classification", dept: "Support", score: 85, timeSaved: "84 hrs/mo", efficiencyGain: "+24%", priority: "High", impact: "High" },
  { id: 4, task: "Report generation pipeline", dept: "Operations", score: 82, timeSaved: "72 hrs/mo", efficiencyGain: "+20%", priority: "High", impact: "Medium" },
  { id: 5, task: "Lead scoring automation", dept: "Sales", score: 78, timeSaved: "64 hrs/mo", efficiencyGain: "+18%", priority: "High", impact: "High" },
  { id: 6, task: "Social media scheduling", dept: "Marketing", score: 74, timeSaved: "52 hrs/mo", efficiencyGain: "+15%", priority: "Medium", impact: "Medium" },
  { id: 7, task: "Employee onboarding flow", dept: "HR", score: 71, timeSaved: "48 hrs/mo", efficiencyGain: "+22%", priority: "Medium", impact: "Medium" },
  { id: 8, task: "Data sync between CRM & ERP", dept: "Operations", score: 68, timeSaved: "44 hrs/mo", efficiencyGain: "+12%", priority: "Medium", impact: "Medium" },
  { id: 9, task: "Expense report processing", dept: "Finance", score: 65, timeSaved: "36 hrs/mo", efficiencyGain: "+14%", priority: "Low", impact: "Low" },
  { id: 10, task: "Meeting notes summarization", dept: "All", score: 62, timeSaved: "32 hrs/mo", efficiencyGain: "+10%", priority: "Low", impact: "Medium" },
];

const priorityColors: Record<string, string> = {
  "Critical": "bg-red-50 text-red-700",
  "High": "bg-orange-50 text-orange-700",
  "Medium": "bg-blue-50 text-blue-700",
  "Low": "bg-gray-100 text-gray-600",
};

export default function OpportunitiesPage() {
  const { onMenuClick } = useSidebar();

  const totalTimeSaved = "648 hrs/mo";
  const totalOpportunities = opportunities.length;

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
              <RiLightbulbLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Automation Opportunities
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Prioritized list of automation candidates ranked by potential impact
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiLightbulbLine className="size-5 text-blue-600 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">{totalOpportunities}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Opportunities Found</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiTimeLine className="size-5 text-green-600 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">{totalTimeSaved}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Total Time Saveable</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiFlashlightLine className="size-5 text-orange-500 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">+19.5%</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Avg. Efficiency Gain</p>
            </div>
          </div>

          {/* Opportunity List */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              Opportunity Rankings
            </h2>
          </div>
          <div className="space-y-3">
            {opportunities.map((opp) => (
              <div key={opp.id} className="flex flex-col gap-3 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base lg:flex-row lg:items-center">
                {/* Rank & Score */}
                <div className="flex items-center gap-3 lg:w-16 shrink-0">
                  <span className="text-text-soft-400 text-xs font-semibold w-5">#{opp.id}</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-50">
                    <span className="text-green-700 text-xs font-bold">{opp.score}</span>
                  </div>
                </div>

                {/* Task Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{opp.task}</p>
                  <p className="text-text-soft-400 text-[10px] font-medium">{opp.dept}</p>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap gap-3 shrink-0">
                  <div className="text-center min-w-[70px]">
                    <p className="text-green-600 text-xs font-semibold">{opp.timeSaved}</p>
                    <p className="text-text-soft-400 text-[10px]">Time Saved</p>
                  </div>
                  <div className="text-center min-w-[50px]">
                    <p className="text-blue-600 text-xs font-semibold flex items-center justify-center">
                      <RiArrowUpSLine className="size-3" />{opp.efficiencyGain}
                    </p>
                    <p className="text-text-soft-400 text-[10px]">Efficiency</p>
                  </div>
                  <div className="text-center min-w-[60px]">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${priorityColors[opp.priority]}`}>
                      {opp.priority}
                    </span>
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
