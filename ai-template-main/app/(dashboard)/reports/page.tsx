"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiMenu3Line,
  RiFileTextLine,
  RiArrowRightSLine,
  RiBarChartBoxLine,
  RiMoneyDollarCircleLine,
  RiGroupLine,
  RiLightbulbLine,
} from "@remixicon/react";

const executiveSummary = {
  automationLevel: "42%",
  criticalInefficiency: "Email follow-ups & invoice processing consume 216 hrs/mo manually",
  biggestOpportunity: "Sales pipeline automation — potential 120 hrs/mo savings",
  overallEfficiency: "57% (up from 49% last quarter)",
};

const financialImpact = {
  estimatedCostLoss: "$312,000/mo",
  potentialSavings: "$184,000/mo",
  roiPotential: "3.2x",
};

const departmentBreakdown = [
  { name: "Engineering", automation: "67%", opportunity: "18%", efficiency: "82%" },
  { name: "Marketing", automation: "34%", opportunity: "42%", efficiency: "51%" },
  { name: "Sales", automation: "28%", opportunity: "48%", efficiency: "44%" },
  { name: "Support", automation: "45%", opportunity: "29%", efficiency: "63%" },
  { name: "HR", automation: "22%", opportunity: "51%", efficiency: "38%" },
  { name: "Operations", automation: "51%", opportunity: "24%", efficiency: "68%" },
];

const strategicInsights = [
  "Sales department has the highest automation opportunity (48%) — prioritize CRM workflow automation",
  "HR shows lowest maturity — onboarding and payroll automation recommended as quick wins",
  "Engineering leads in automation but CI/CD pipeline optimization can save additional 40 hrs/mo",
  "Cross-department report generation is highly redundant — centralized reporting recommended",
];

const reportLinks = [
  { title: "Opportunity Report", description: "Detailed automation opportunity analysis", href: "/opportunity-report", icon: RiLightbulbLine },
  { title: "Maturity Report", description: "Automation maturity assessment", href: "/maturity", icon: RiBarChartBoxLine },
];

export default function ReportsPage() {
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
              <RiFileTextLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Executive Reports
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Auto-generated executive summary with financial impact and strategic insights
              </p>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Executive Summary</h2>
            <div className="space-y-3">
              {Object.entries(executiveSummary).map(([key, value]) => (
                <div key={key} className="rounded-xl border border-faded-lighter p-4">
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-1 capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                  <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Impact */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Financial Impact</h2>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-faded-lighter p-4 text-center">
                <RiMoneyDollarCircleLine className="size-5 text-red-500 mx-auto mb-2" />
                <p className="text-red-500 text-lg font-semibold">{financialImpact.estimatedCostLoss}</p>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Est. Cost Loss</p>
              </div>
              <div className="rounded-xl border border-faded-lighter p-4 text-center">
                <RiMoneyDollarCircleLine className="size-5 text-green-600 mx-auto mb-2" />
                <p className="text-green-600 text-lg font-semibold">{financialImpact.potentialSavings}</p>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Potential Savings</p>
              </div>
              <div className="rounded-xl border border-faded-lighter p-4 text-center">
                <RiMoneyDollarCircleLine className="size-5 text-blue-600 mx-auto mb-2" />
                <p className="text-blue-600 text-lg font-semibold">{financialImpact.roiPotential}</p>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">ROI Potential</p>
              </div>
            </div>
          </div>

          {/* Department Breakdown */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Department Breakdown</h2>
            <div className="rounded-xl border border-faded-lighter overflow-hidden">
              <div className="grid grid-cols-4 gap-0 border-b border-faded-lighter bg-bg-weak-50 px-4 py-2.5">
                <span className="text-text-soft-400 text-xs font-medium">Department</span>
                <span className="text-text-soft-400 text-xs font-medium text-center">Automation %</span>
                <span className="text-text-soft-400 text-xs font-medium text-center">Opportunity %</span>
                <span className="text-text-soft-400 text-xs font-medium text-center">Efficiency</span>
              </div>
              {departmentBreakdown.map((d) => (
                <div key={d.name} className="grid grid-cols-4 gap-0 border-b border-faded-lighter last:border-b-0 px-4 py-3">
                  <span className="text-text-strong-950 text-sm font-medium">{d.name}</span>
                  <span className="text-green-600 text-sm font-semibold text-center">{d.automation}</span>
                  <span className="text-blue-600 text-sm font-semibold text-center">{d.opportunity}</span>
                  <span className="text-text-strong-950 text-sm font-semibold text-center">{d.efficiency}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Insights */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Strategic Insights</h2>
            <div className="space-y-2">
              {strategicInsights.map((insight, i) => (
                <div key={i} className="flex items-start gap-3 rounded-xl border border-faded-lighter p-4">
                  <RiLightbulbLine className="size-4 text-green-600 mt-0.5 shrink-0" />
                  <p className="text-text-sub-600 tracking-spacing-tiny-2 text-sm font-medium">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Reports */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Related Reports</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {reportLinks.map((r) => {
                const IconComp = r.icon;
                return (
                  <Link key={r.href} href={r.href} className="group flex items-center gap-3 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50">
                      <IconComp className="size-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{r.title}</p>
                      <p className="text-text-soft-400 text-xs">{r.description}</p>
                    </div>
                    <RiArrowRightSLine className="size-4 text-text-soft-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
