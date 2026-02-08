"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiHeartPulseLine,
  RiCheckboxCircleLine,
  RiAlarmWarningLine,
  RiCloseCircleLine,
  RiErrorWarningLine,
} from "@remixicon/react";

const automationHealthData = [
  { name: "CRM Lead Assignment", status: "healthy", efficiency: 95, lastRun: "2 min ago", errorRate: "0.1%", uptime: "99.9%" },
  { name: "CI/CD Pipeline", status: "healthy", efficiency: 98, lastRun: "5 min ago", errorRate: "0.2%", uptime: "99.8%" },
  { name: "Data Backup & Sync", status: "healthy", efficiency: 100, lastRun: "1 hr ago", errorRate: "0%", uptime: "100%" },
  { name: "Email Campaign Triggers", status: "warning", efficiency: 72, lastRun: "3 hrs ago", errorRate: "4.2%", uptime: "96.1%" },
  { name: "Inventory Tracking", status: "warning", efficiency: 68, lastRun: "6 hrs ago", errorRate: "5.8%", uptime: "94.3%" },
  { name: "Ticket Auto-classification", status: "warning", efficiency: 55, lastRun: "12 hrs ago", errorRate: "8.1%", uptime: "91.5%" },
  { name: "Report Generation", status: "broken", efficiency: 12, lastRun: "3 days ago", errorRate: "45%", uptime: "52%" },
  { name: "Social Media Publishing", status: "broken", efficiency: 0, lastRun: "5 days ago", errorRate: "100%", uptime: "0%" },
  { name: "Payroll Sync", status: "broken", efficiency: 8, lastRun: "2 days ago", errorRate: "62%", uptime: "38%" },
  { name: "CRM-ERP Data Bridge", status: "overlapping", efficiency: 45, lastRun: "1 hr ago", errorRate: "3%", uptime: "97%" },
];

const statusIcons: Record<string, { icon: typeof RiCheckboxCircleLine; color: string; bg: string; label: string }> = {
  healthy: { icon: RiCheckboxCircleLine, color: "text-green-600", bg: "bg-green-50", label: "Healthy" },
  warning: { icon: RiAlarmWarningLine, color: "text-orange-500", bg: "bg-orange-50", label: "Low Efficiency" },
  broken: { icon: RiCloseCircleLine, color: "text-red-500", bg: "bg-red-50", label: "Broken" },
  overlapping: { icon: RiErrorWarningLine, color: "text-blue-600", bg: "bg-blue-50", label: "Overlapping" },
};

export default function HealthPage() {
  const { onMenuClick } = useSidebar();

  const healthy = automationHealthData.filter(a => a.status === "healthy").length;
  const warning = automationHealthData.filter(a => a.status === "warning").length;
  const broken = automationHealthData.filter(a => a.status === "broken").length;
  const overlapping = automationHealthData.filter(a => a.status === "overlapping").length;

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
              <RiHeartPulseLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Automation Health Monitor
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Monitor the quality and performance of your existing automations
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-green-600 text-2xl font-semibold">{healthy}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Healthy</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-orange-500 text-2xl font-semibold">{warning}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Low Efficiency</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-red-500 text-2xl font-semibold">{broken}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Broken</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-blue-600 text-2xl font-semibold">{overlapping}</p>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">Overlapping</p>
            </div>
          </div>

          {/* Health List */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              All Automations
            </h2>
          </div>
          <div className="space-y-3">
            {automationHealthData.map((auto) => {
              const config = statusIcons[auto.status];
              const IconComp = config.icon;
              return (
                <div key={auto.name} className="flex flex-col gap-3 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base lg:flex-row lg:items-center">
                  <div className="flex items-center gap-3 lg:w-64 shrink-0">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                      <IconComp className={`size-4.5 ${config.color}`} />
                    </div>
                    <div>
                      <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{auto.name}</p>
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 flex-1 lg:justify-end">
                    <div className="text-center min-w-[60px]">
                      <p className={`text-xs font-semibold ${auto.efficiency >= 80 ? "text-green-600" : auto.efficiency >= 50 ? "text-orange-500" : "text-red-500"}`}>
                        {auto.efficiency}%
                      </p>
                      <p className="text-text-soft-400 text-[10px]">Efficiency</p>
                    </div>
                    <div className="text-center min-w-[60px]">
                      <p className="text-text-strong-950 text-xs font-semibold">{auto.uptime}</p>
                      <p className="text-text-soft-400 text-[10px]">Uptime</p>
                    </div>
                    <div className="text-center min-w-[60px]">
                      <p className={`text-xs font-semibold ${parseFloat(auto.errorRate) > 5 ? "text-red-500" : "text-text-strong-950"}`}>
                        {auto.errorRate}
                      </p>
                      <p className="text-text-soft-400 text-[10px]">Error Rate</p>
                    </div>
                    <div className="text-center min-w-[70px]">
                      <p className="text-text-sub-600 text-xs font-medium">{auto.lastRun}</p>
                      <p className="text-text-soft-400 text-[10px]">Last Run</p>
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
