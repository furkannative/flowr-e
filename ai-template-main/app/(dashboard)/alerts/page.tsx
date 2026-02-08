"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiAlarmWarningLine,
  RiErrorWarningLine,
  RiInformationLine,
  RiCheckboxCircleLine,
} from "@remixicon/react";

type AlertType = "critical" | "warning" | "info" | "success";

const alerts: { id: number; type: AlertType; title: string; message: string; time: string; dept?: string }[] = [
  { id: 1, type: "critical", title: "Report Generation Automation Failed", message: "The automated report pipeline has been down for 3 days. Manual report generation required.", time: "2 hours ago", dept: "Operations" },
  { id: 2, type: "critical", title: "Social Media Publishing Stopped", message: "Auto-publish integration disconnected. All scheduled posts are paused.", time: "5 hours ago", dept: "Marketing" },
  { id: 3, type: "critical", title: "Payroll Sync Error Rate at 62%", message: "Payroll data sync between HR system and finance has a critical error rate.", time: "1 day ago", dept: "HR" },
  { id: 4, type: "warning", title: "Email Campaign Efficiency Dropping", message: "Campaign trigger automation efficiency dropped to 72%. 4.2% error rate detected.", time: "3 hours ago", dept: "Marketing" },
  { id: 5, type: "warning", title: "Ticket Classification Accuracy Declining", message: "Auto-classification accuracy down to 55%. Model retraining recommended.", time: "6 hours ago", dept: "Support" },
  { id: 6, type: "warning", title: "Inventory Tracking Delays", message: "Automation processing time increased by 40%. Performance optimization needed.", time: "12 hours ago", dept: "Operations" },
  { id: 7, type: "info", title: "New Automation Opportunity Detected", message: "Meeting scheduling across all departments shows 72 hrs/mo automation potential.", time: "1 day ago" },
  { id: 8, type: "info", title: "Automation Coverage Gap: HR Department", message: "HR department automation coverage at 22% — significantly below company average of 42%.", time: "2 days ago", dept: "HR" },
  { id: 9, type: "info", title: "Efficiency Trend Positive", message: "Overall company efficiency improved by 8% this quarter. 5 departments showing growth.", time: "3 days ago" },
  { id: 10, type: "success", title: "CRM Lead Assignment Running Smoothly", message: "95% efficiency, 99.9% uptime over the last 30 days. No action needed.", time: "1 day ago", dept: "Sales" },
];

const alertConfig: Record<AlertType, { icon: typeof RiAlarmWarningLine; color: string; bg: string; label: string }> = {
  critical: { icon: RiErrorWarningLine, color: "text-red-600", bg: "bg-red-50", label: "Critical" },
  warning: { icon: RiAlarmWarningLine, color: "text-orange-500", bg: "bg-orange-50", label: "Warning" },
  info: { icon: RiInformationLine, color: "text-blue-600", bg: "bg-blue-50", label: "Info" },
  success: { icon: RiCheckboxCircleLine, color: "text-green-600", bg: "bg-green-50", label: "Resolved" },
};

export default function AlertsPage() {
  const { onMenuClick } = useSidebar();

  const criticalCount = alerts.filter(a => a.type === "critical").length;
  const warningCount = alerts.filter(a => a.type === "warning").length;
  const infoCount = alerts.filter(a => a.type === "info").length;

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
              <RiAlarmWarningLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Alerts & Insights
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Real-time notifications about inefficiencies, gaps, and opportunities
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-red-100 bg-red-50/50 p-4 text-center">
              <p className="text-red-600 text-2xl font-semibold">{criticalCount}</p>
              <p className="text-red-600/70 tracking-spacing-tiny-2 text-xs font-medium">Critical</p>
            </div>
            <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4 text-center">
              <p className="text-orange-500 text-2xl font-semibold">{warningCount}</p>
              <p className="text-orange-500/70 tracking-spacing-tiny-2 text-xs font-medium">Warnings</p>
            </div>
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-center">
              <p className="text-blue-600 text-2xl font-semibold">{infoCount}</p>
              <p className="text-blue-600/70 tracking-spacing-tiny-2 text-xs font-medium">Insights</p>
            </div>
          </div>

          {/* Alerts List */}
          <div className="space-y-3">
            {alerts.map((alert) => {
              const config = alertConfig[alert.type];
              const IconComp = config.icon;
              return (
                <div key={alert.id} className={`rounded-xl border p-4 transition-all hover:border-faded-base ${alert.type === "critical" ? "border-red-200" : "border-faded-lighter"}`}>
                  <div className="flex items-start gap-3">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${config.bg}`}>
                      <IconComp className={`size-4.5 ${config.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{alert.title}</h3>
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${config.bg} ${config.color}`}>
                          {config.label}
                        </span>
                      </div>
                      <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-2">{alert.message}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-text-soft-400 text-[10px]">{alert.time}</span>
                        {alert.dept && (
                          <>
                            <span className="text-text-soft-400 text-[10px]">·</span>
                            <span className="text-text-soft-400 text-[10px]">{alert.dept}</span>
                          </>
                        )}
                      </div>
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
