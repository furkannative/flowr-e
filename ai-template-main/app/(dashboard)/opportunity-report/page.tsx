"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiFileChartLine,
  RiTimeLine,
  RiFlashlightLine,
  RiLightbulbLine,
} from "@remixicon/react";

const opportunityList = [
  { task: "Sales email follow-up automation", savings: "120 hrs/mo", priority: 1, effort: "Low", impact: "High", actionPlan: "Implement CRM-based auto-follow-up sequences with personalized templates" },
  { task: "Invoice processing workflow", savings: "96 hrs/mo", priority: 2, effort: "Medium", impact: "High", actionPlan: "Deploy OCR + auto-matching for invoice intake and approval routing" },
  { task: "Customer ticket classification", savings: "84 hrs/mo", priority: 3, effort: "Medium", impact: "High", actionPlan: "Train AI classifier for support tickets with auto-routing rules" },
  { task: "Report generation automation", savings: "72 hrs/mo", priority: 4, effort: "Low", impact: "Medium", actionPlan: "Create automated dashboard reports with scheduled delivery" },
  { task: "Lead scoring model", savings: "64 hrs/mo", priority: 5, effort: "Medium", impact: "High", actionPlan: "Implement ML-based lead scoring using CRM + behavioral data" },
  { task: "Social media scheduling", savings: "52 hrs/mo", priority: 6, effort: "Low", impact: "Medium", actionPlan: "Integrate content calendar with auto-publish across platforms" },
  { task: "Employee onboarding flow", savings: "48 hrs/mo", priority: 7, effort: "Low", impact: "Medium", actionPlan: "Automate document generation, access provisioning, and training scheduling" },
  { task: "Data sync CRM-ERP", savings: "44 hrs/mo", priority: 8, effort: "High", impact: "Medium", actionPlan: "Build bi-directional sync pipeline with conflict resolution" },
];

const effortColors: Record<string, string> = {
  "Low": "bg-green-50 text-green-700",
  "Medium": "bg-orange-50 text-orange-700",
  "High": "bg-red-50 text-red-700",
};

export default function OpportunityReportPage() {
  const { onMenuClick } = useSidebar();
  const totalSavings = "580 hrs/mo";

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
              <RiFileChartLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Opportunity Report
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Detailed automation opportunity analysis with recommended action plans
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiLightbulbLine className="size-5 text-blue-600 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">{opportunityList.length}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Opportunities</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiTimeLine className="size-5 text-green-600 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">{totalSavings}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Total Savings</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <RiFlashlightLine className="size-5 text-orange-500 mx-auto mb-2" />
              <p className="text-text-strong-950 text-lg font-semibold">3.1x</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Avg. ROI</p>
            </div>
          </div>

          {/* Opportunity Detail List */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              Prioritized Opportunities
            </h2>
          </div>
          <div className="space-y-4">
            {opportunityList.map((opp) => (
              <div key={opp.priority} className="rounded-xl border border-faded-lighter p-5 transition-all hover:border-faded-base">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-50 text-green-700 text-xs font-bold shrink-0">
                      {opp.priority}
                    </span>
                    <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{opp.task}</h3>
                  </div>
                </div>
                <div className="ml-9 space-y-3">
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-1.5">
                      <RiTimeLine className="size-3.5 text-green-600" />
                      <span className="text-green-600 text-xs font-semibold">{opp.savings}</span>
                    </div>
                    <div className="h-3 w-px bg-gray-200" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-text-soft-400 text-xs">Effort:</span>
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${effortColors[opp.effort]}`}>{opp.effort}</span>
                    </div>
                    <div className="h-3 w-px bg-gray-200" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-text-soft-400 text-xs">Impact:</span>
                      <span className="text-text-strong-950 text-xs font-semibold">{opp.impact}</span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-bg-weak-50 p-3">
                    <p className="text-text-soft-400 text-[10px] font-medium mb-1">Action Plan</p>
                    <p className="text-text-sub-600 tracking-spacing-tiny-2 text-xs font-medium">{opp.actionPlan}</p>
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

