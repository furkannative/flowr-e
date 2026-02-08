"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiShieldCheckLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiAlarmWarningLine,
} from "@remixicon/react";

const automations = [
  { name: "CRM Lead Assignment", status: "automated", coverage: 95, dept: "Sales" },
  { name: "Email Campaign Triggers", status: "automated", coverage: 88, dept: "Marketing" },
  { name: "CI/CD Pipeline", status: "automated", coverage: 98, dept: "Engineering" },
  { name: "Ticket Auto-classification", status: "partial", coverage: 62, dept: "Support" },
  { name: "Invoice Processing", status: "manual", coverage: 15, dept: "Finance" },
  { name: "Report Generation", status: "partial", coverage: 45, dept: "Operations" },
  { name: "Employee Onboarding", status: "manual", coverage: 8, dept: "HR" },
  { name: "Data Backup & Sync", status: "automated", coverage: 100, dept: "Engineering" },
  { name: "Social Media Publishing", status: "partial", coverage: 55, dept: "Marketing" },
  { name: "Payroll Processing", status: "partial", coverage: 40, dept: "HR" },
  { name: "Inventory Tracking", status: "automated", coverage: 82, dept: "Operations" },
  { name: "Customer Follow-ups", status: "manual", coverage: 12, dept: "Sales" },
];

const statusConfig: Record<string, { color: string; bg: string; icon: typeof RiCheckboxCircleLine; label: string }> = {
  automated: { color: "text-green-600", bg: "bg-green-50", icon: RiCheckboxCircleLine, label: "Automated" },
  partial: { color: "text-orange-500", bg: "bg-orange-50", icon: RiAlarmWarningLine, label: "Partial" },
  manual: { color: "text-red-500", bg: "bg-red-50", icon: RiCloseCircleLine, label: "Manual" },
};

export default function CoveragePage() {
  const { onMenuClick } = useSidebar();

  const automated = automations.filter(a => a.status === "automated").length;
  const partial = automations.filter(a => a.status === "partial").length;
  const manual = automations.filter(a => a.status === "manual").length;
  const avgCoverage = Math.round(automations.reduce((sum, a) => sum + a.coverage, 0) / automations.length);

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
              <RiShieldCheckLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Automation Coverage Explorer
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                View your automation landscape — what&apos;s covered, what&apos;s not, and where the gaps are
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-green-600 text-2xl font-semibold">{avgCoverage}%</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Avg. Coverage</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-green-600 text-2xl font-semibold">{automated}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Fully Automated</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-orange-500 text-2xl font-semibold">{partial}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Partially Automated</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-red-500 text-2xl font-semibold">{manual}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Manual</p>
            </div>
          </div>

          {/* Automation List */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              All Processes ({automations.length})
            </h2>
          </div>
          <div className="space-y-3">
            {automations.map((auto) => {
              const config = statusConfig[auto.status];
              const IconComp = config.icon;
              return (
                <div key={auto.name} className="flex items-center gap-4 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                    <IconComp className={`size-4.5 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{auto.name}</p>
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                    </div>
                    <p className="text-text-soft-400 text-[10px] font-medium">{auto.dept}</p>
                  </div>
                  <div className="w-32 shrink-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-text-soft-400 text-[10px]">Coverage</span>
                      <span className="text-text-strong-950 text-xs font-semibold">{auto.coverage}%</span>
                    </div>
                    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                      <div className={`h-full rounded-full ${
                        auto.coverage >= 80 ? "bg-green-500" : auto.coverage >= 40 ? "bg-orange-400" : "bg-red-400"
                      }`} style={{ width: `${auto.coverage}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
