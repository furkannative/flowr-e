"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiGroupLine,
  RiArrowUpSLine,
  RiArrowDownSLine,
} from "@remixicon/react";

const departments = [
  { name: "Engineering", automation: 67, manual: 33, opportunity: 18, efficiency: 82, maturity: "Advanced", timeManual: "340 hrs", timeAuto: "690 hrs", bottleneck: "Code reviews, testing" },
  { name: "Marketing", automation: 34, manual: 66, opportunity: 42, efficiency: 51, maturity: "Basic", timeManual: "820 hrs", timeAuto: "420 hrs", bottleneck: "Content creation, reporting" },
  { name: "Sales", automation: 28, manual: 72, opportunity: 48, efficiency: 44, maturity: "Basic", timeManual: "920 hrs", timeAuto: "360 hrs", bottleneck: "Lead qualification, data entry" },
  { name: "Customer Support", automation: 45, manual: 55, opportunity: 29, efficiency: 63, maturity: "Intermediate", timeManual: "580 hrs", timeAuto: "480 hrs", bottleneck: "Ticket routing, follow-ups" },
  { name: "HR", automation: 22, manual: 78, opportunity: 51, efficiency: 38, maturity: "Beginner", timeManual: "640 hrs", timeAuto: "180 hrs", bottleneck: "Onboarding, payroll processing" },
  { name: "Operations", automation: 51, manual: 49, opportunity: 24, efficiency: 68, maturity: "Intermediate", timeManual: "390 hrs", timeAuto: "410 hrs", bottleneck: "Inventory, scheduling" },
  { name: "Finance", automation: 39, manual: 61, opportunity: 36, efficiency: 55, maturity: "Basic", timeManual: "510 hrs", timeAuto: "320 hrs", bottleneck: "Invoice processing, reconciliation" },
];

const companyAvg = { automation: 41, manual: 59, efficiency: 57 };

export default function DepartmentsPage() {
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
              <RiGroupLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Department Dashboard
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Compare automation levels and efficiency across departments
              </p>
            </div>
          </div>

          {/* Company Average */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-1">Company Avg. Automation</p>
              <p className="text-green-600 text-2xl font-semibold">{companyAvg.automation}%</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-1">Company Avg. Manual</p>
              <p className="text-orange-600 text-2xl font-semibold">{companyAvg.manual}%</p>
            </div>
            <div className="rounded-xl border border-faded-lighter p-4 text-center">
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-1">Company Avg. Efficiency</p>
              <p className="text-blue-600 text-2xl font-semibold">{companyAvg.efficiency}%</p>
            </div>
          </div>

          {/* Department Cards */}
          <div className="mb-4">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              All Departments
            </h2>
          </div>
          <div className="space-y-3">
            {departments.map((dept) => {
              const aboveAvg = dept.automation > companyAvg.automation;
              return (
                <div key={dept.name} className="rounded-xl border border-faded-lighter p-5 transition-all hover:border-faded-base">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{dept.name}</h3>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        dept.maturity === "Advanced" ? "bg-green-50 text-green-700" :
                        dept.maturity === "Intermediate" ? "bg-blue-50 text-blue-700" :
                        dept.maturity === "Basic" ? "bg-orange-50 text-orange-700" :
                        "bg-red-50 text-red-700"
                      }`}>
                        {dept.maturity}
                      </span>
                    </div>
                    <span className={`flex items-center text-xs font-medium ${aboveAvg ? "text-green-600" : "text-red-500"}`}>
                      {aboveAvg ? <RiArrowUpSLine className="size-3.5" /> : <RiArrowDownSLine className="size-3.5" />}
                      vs avg
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                      <div className="h-full rounded-l-full bg-green-500" style={{ width: `${dept.automation}%` }} />
                      <div className="h-full rounded-r-full bg-orange-400" style={{ width: `${dept.manual}%` }} />
                    </div>
                    <div className="flex justify-between mt-1.5">
                      <span className="text-[10px] text-green-600 font-medium">{dept.automation}% automated</span>
                      <span className="text-[10px] text-orange-500 font-medium">{dept.manual}% manual</span>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
                    <div>
                      <p className="text-text-soft-400 text-[10px] font-medium">Opportunity</p>
                      <p className="text-blue-600 text-sm font-semibold">{dept.opportunity}%</p>
                    </div>
                    <div>
                      <p className="text-text-soft-400 text-[10px] font-medium">Efficiency</p>
                      <p className="text-text-strong-950 text-sm font-semibold">{dept.efficiency}%</p>
                    </div>
                    <div>
                      <p className="text-text-soft-400 text-[10px] font-medium">Manual Time</p>
                      <p className="text-text-strong-950 text-sm font-semibold">{dept.timeManual}</p>
                    </div>
                    <div>
                      <p className="text-text-soft-400 text-[10px] font-medium">Auto Time</p>
                      <p className="text-text-strong-950 text-sm font-semibold">{dept.timeAuto}</p>
                    </div>
                    <div className="col-span-2 lg:col-span-1">
                      <p className="text-text-soft-400 text-[10px] font-medium">Bottleneck</p>
                      <p className="text-text-sub-600 text-xs font-medium">{dept.bottleneck}</p>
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
