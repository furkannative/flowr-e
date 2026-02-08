"use client";
import * as React from "react";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import * as Input from "@/components/ui/input";
import Link from "next/link";
import {
  RiMenu3Line,
  RiFileTextLine,
  RiDownloadLine,
  RiShareLine,
  RiCalendarLine,
  RiAddLine,
  RiArrowRightSLine,
  RiBarChartBoxLine,
  RiMoneyDollarCircleLine,
  RiLightbulbLine,
  RiTimeLine,
} from "@remixicon/react";

interface SavedReport {
  id: string;
  title: string;
  lastGenerated: string;
  period: string;
  highlights: string[];
}

const savedReports: SavedReport[] = [
  {
    id: "monthly-exec-jan",
    title: "Monthly Executive Summary",
    lastGenerated: "2 days ago",
    period: "January 2026",
    highlights: [
      "Maturity increased from 24% → 26%",
      "3 new automations deployed",
      "$12K additional monthly value",
    ],
  },
  {
    id: "q1-board",
    title: "Q1 2026 Board Presentation",
    lastGenerated: "5 days ago",
    period: "Q1 2026 (Jan-Mar)",
    highlights: [
      "12 automations deployed in quarter",
      "$47K realized savings",
      "ROI: 15.7x",
    ],
  },
  {
    id: "sales-deep-dive",
    title: "Sales Department Deep Dive",
    lastGenerated: "1 week ago",
    period: "Last 30 days",
    highlights: [],
  },
];

const quickReports = [
  { title: "Current Snapshot", icon: RiBarChartBoxLine },
  { title: "Month-over-Month Trends", icon: RiBarChartBoxLine },
  { title: "Department Comparison", icon: RiBarChartBoxLine },
  { title: "ROI Analysis", icon: RiMoneyDollarCircleLine },
  { title: "Gap Analysis", icon: RiLightbulbLine },
  { title: "Automation Performance", icon: RiTimeLine },
];

export default function Reports2Page() {
  const { onMenuClick } = useSidebar();

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="border-stroke-soft-200 flex items-center justify-between border-b px-5 py-4 pl-4 lg:hidden">
        <Button.Root variant="neutral" mode="ghost" onClick={onMenuClick} className="size-8 cursor-pointer rounded-lg p-0">
          <Button.Icon as={RiMenu3Line} className="text-text-soft-400 size-5" />
        </Button.Root>
      </div>
      <div className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-8">
        <div className="mx-auto w-full max-w-5xl">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
                <RiFileTextLine className="size-7 text-green-600/56" />
              </div>
              <div>
                <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                  Reports & Analytics
                </h1>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                  Executive reports for board presentations and stakeholder sharing
                </p>
              </div>
            </div>
            <Button.Root
              variant="neutral"
              mode="filled"
              size="small"
              className="tracking-spacing-tiny-2 focus:shadow-button-green-focus cursor-pointer bg-green-600 text-sm font-medium text-white hover:bg-green-500"
            >
              <Button.Icon as={RiAddLine} />
              New Report
            </Button.Root>
          </div>

          {/* Saved Reports */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              SAVED REPORTS ({savedReports.length})
            </h2>
            <div className="space-y-3">
              {savedReports.map((report) => (
                <div
                  key={report.id}
                  className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="text-text-strong-950 text-base font-semibold">
                          📊 {report.title}
                        </h3>
                      </div>
                      <p className="text-text-soft-400 mb-1 text-sm font-medium">
                        Last generated: {report.lastGenerated}
                      </p>
                      <p className="text-text-soft-400 mb-3 text-sm font-medium">
                        Period: {report.period}
                      </p>
                      {report.highlights.length > 0 && (
                        <div className="mb-3">
                          <p className="text-text-strong-950 mb-2 text-sm font-semibold">
                            Highlights:
                          </p>
                          <ul className="space-y-1">
                            {report.highlights.map((highlight, i) => (
                              <li key={i} className="text-text-soft-400 flex items-start gap-2 text-sm font-medium">
                                <span className="text-green-600 mt-1">•</span>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="ml-4 flex gap-2">
                      <Link href={`/reports2/${report.id}`}>
                        <Button.Root
                          variant="neutral"
                          mode="stroke"
                          size="small"
                          className="cursor-pointer"
                        >
                          View Report
                        </Button.Root>
                      </Link>
                      <Button.Root
                        variant="neutral"
                        mode="stroke"
                        size="small"
                        className="cursor-pointer"
                      >
                        <Button.Icon as={RiDownloadLine} />
                        PDF
                      </Button.Root>
                      <Button.Root
                        variant="neutral"
                        mode="stroke"
                        size="small"
                        className="cursor-pointer"
                      >
                        <Button.Icon as={RiShareLine} />
                      </Button.Root>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Reports */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              QUICK REPORTS (Generate instantly)
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {quickReports.map((report) => {
                const IconComp = report.icon;
                return (
                  <button
                    key={report.title}
                    className="border-faded-lighter flex items-center gap-3 rounded-xl border bg-bg-white-0 p-4 text-left transition-shadow hover:shadow-lg"
                  >
                    <div className="bg-green-50 flex size-10 shrink-0 items-center justify-center rounded-lg">
                      <IconComp className="size-5 text-green-600" />
                    </div>
                    <span className="text-text-strong-950 text-sm font-medium">
                      {report.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scheduled Reports */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              SCHEDULED REPORTS
            </h2>
            <div className="space-y-3">
              <div className="border-faded-lighter rounded-xl border bg-bg-white-0 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-50 flex size-8 items-center justify-center rounded-lg">
                      <RiCalendarLine className="size-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-text-strong-950 text-sm font-semibold">
                        ☑ Monthly Executive Summary
                      </p>
                      <p className="text-text-soft-400 text-xs font-medium">
                        To: mike@acme.com, board@acme.com
                      </p>
                      <p className="text-text-soft-400 text-xs font-medium">
                        Next: February 1, 2026 at 9:00 AM
                      </p>
                    </div>
                  </div>
                  <Button.Root
                    variant="neutral"
                    mode="stroke"
                    size="small"
                    className="cursor-pointer"
                  >
                    Edit Schedule
                  </Button.Root>
                </div>
              </div>
              <div className="border-faded-lighter rounded-xl border bg-bg-white-0 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-50 flex size-8 items-center justify-center rounded-lg">
                      <RiCalendarLine className="size-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-text-strong-950 text-sm font-semibold">
                        ☑ Weekly Department Updates
                      </p>
                      <p className="text-text-soft-400 text-xs font-medium">
                        To: Department heads
                      </p>
                      <p className="text-text-soft-400 text-xs font-medium">
                        Next: Monday at 8:00 AM
                      </p>
                    </div>
                  </div>
                  <Button.Root
                    variant="neutral"
                    mode="stroke"
                    size="small"
                    className="cursor-pointer"
                  >
                    Edit Schedule
                  </Button.Root>
                </div>
              </div>
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="small"
                className="cursor-pointer"
              >
                <Button.Icon as={RiAddLine} />
                Add Scheduled Report
              </Button.Root>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
