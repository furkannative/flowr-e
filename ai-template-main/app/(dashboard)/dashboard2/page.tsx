"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiMenu3Line,
  RiDashboardLine,
  RiArrowUpSLine,
  RiArrowDownSLine,
  RiArrowRightSLine,
  RiTimeLine,
  RiMoneyDollarCircleLine,
  RiFlashlightLine,
  RiDownloadLine,
  RiMailLine,
  RiAddLine,
  RiCalendarLine,
} from "@remixicon/react";

const departmentSummary = [
  { name: "Sales", count: 8, automation: 22, manual: 28, opportunity: 50, status: "critical", value: 189 },
  { name: "Support", count: 5, automation: 15, manual: 35, opportunity: 50, status: "critical", value: 100 },
  { name: "Marketing", count: 3, automation: 31, manual: 29, opportunity: 40, status: "medium", value: 48 },
  { name: "Engineering", count: 25, automation: 45, manual: 25, opportunity: 30, status: "good", value: 225 },
];

const topOpportunities = [
  {
    rank: "🥇",
    title: "CRM Data Entry Automation",
    affects: "Sales (8), Support (5) = 13 people",
    impact: "312 hrs/month ($15,600/month)",
    difficulty: "⭐ Easy",
    setupTime: "~20 minutes per person",
  },
  {
    rank: "🥈",
    title: "Email Follow-up Sequences",
    affects: "Sales (8), Marketing (2) = 10 people",
    impact: "240 hrs/month ($12,000/month)",
    difficulty: "⭐ Easy",
    setupTime: "~30 minutes per person",
  },
  {
    rank: "🥉",
    title: "Support Ticket Classification",
    affects: "Support (5)",
    impact: "90 hrs/month ($4,500/month)",
    difficulty: "⭐⭐ Medium",
    setupTime: "~2 hours for team",
  },
];

export default function Dashboard2Page() {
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
          <div className="mb-8">
            <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-2 text-2xl font-semibold">
              ACME CORPORATION
            </h1>
            <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
              B2B SaaS • 50 employees • Last 30 days
            </p>
          </div>

          {/* Automation Maturity */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              AUTOMATION MATURITY
            </h2>
            <div className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6">
              <p className="text-text-strong-950 mb-4 text-sm font-medium">
                Your Company (50 employees)
              </p>
              
              {/* Automated */}
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-text-strong-950 text-sm font-medium">Automated</span>
                  <span className="text-text-strong-950 text-sm font-semibold">26%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-green-500" style={{ width: "26%" }} />
                </div>
              </div>

              {/* Manual Only */}
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-text-strong-950 text-sm font-medium">Manual Only (Cannot automate)</span>
                  <span className="text-text-strong-950 text-sm font-semibold">32%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full bg-gray-400" style={{ width: "32%" }} />
                </div>
              </div>

              {/* Opportunity */}
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-text-strong-950 text-sm font-medium">
                    OPPORTUNITY (Can be automated) 🎯
                  </span>
                  <span className="text-blue-600 text-sm font-semibold">42%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-blue-500" style={{ width: "42%" }} />
                </div>
              </div>

              <div className="bg-blue-50 border-blue-200 mt-4 rounded-lg border p-4">
                <p className="text-text-strong-950 text-sm font-semibold">
                  💰 Unrealized Value: $873,000/year
                </p>
                <p className="text-text-soft-400 text-xs font-medium">
                  = 840 hours/month × $50/hour avg
                </p>
              </div>
            </div>
          </div>

          {/* Maturity Score */}
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6">
              <p className="text-text-soft-400 mb-2 text-xs font-medium">YOUR SCORE</p>
              <p className="text-text-strong-950 mb-1 text-3xl font-semibold">26/100</p>
              <p className="text-orange-600 text-sm font-medium">⚠️ -8 pts</p>
              <p className="text-text-soft-400 text-xs font-medium">Below avg</p>
            </div>
            <div className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6">
              <p className="text-text-soft-400 mb-2 text-xs font-medium">INDUSTRY AVG</p>
              <p className="text-text-strong-950 mb-1 text-3xl font-semibold">34/100</p>
              <p className="text-text-soft-400 text-sm font-medium">B2B SaaS</p>
              <p className="text-text-soft-400 text-xs font-medium">50 employees</p>
            </div>
          </div>

          {/* Department Breakdown */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              DEPARTMENT BREAKDOWN
            </h2>
            <div className="space-y-4">
              {departmentSummary.map((dept) => (
                <div key={dept.name} className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-text-strong-950 mb-1 text-base font-semibold">
                        {dept.name} ({dept.count})
                      </h3>
                      <div className="flex items-center gap-4 text-xs">
                        <span>Auto {dept.automation}%</span>
                        <span>Manual {dept.manual}%</span>
                        <span className="text-blue-600">Opportunity {dept.opportunity}%</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            dept.status === "critical"
                              ? "bg-red-50 text-red-600"
                              : dept.status === "medium"
                                ? "bg-orange-50 text-orange-600"
                                : "bg-green-50 text-green-600"
                          }`}
                        >
                          {dept.status === "critical" ? "🔴 Critical" : dept.status === "medium" ? "🟡 Medium" : "🟢 Good"}
                        </span>
                      </div>
                    </div>
                    <Link
                      href={`/dashboard2/department/${dept.name.toLowerCase()}`}
                      className="text-text-soft-400 hover:text-text-sub-600 text-xs font-medium"
                    >
                      View Details →
                    </Link>
                  </div>
                  <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-green-500" style={{ width: `${dept.automation}%` }} />
                    <div className="h-full -mt-2 bg-orange-400" style={{ width: `${dept.manual}%`, marginLeft: `${dept.automation}%` }} />
                    <div className="h-full -mt-2 bg-blue-500" style={{ width: `${dept.opportunity}%`, marginLeft: `${dept.automation + dept.manual}%` }} />
                  </div>
                  <p className="text-text-soft-400 text-xs font-medium">
                    {dept.value} hrs/month unrealized (${(dept.value * 50).toLocaleString()}/month)
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Opportunities */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              TOP OPPORTUNITIES (Company-wide)
            </h2>
            <div className="space-y-4">
              {topOpportunities.map((opp) => (
                <div key={opp.title} className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6">
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-lg">{opp.rank}</span>
                        <h3 className="text-text-strong-950 text-base font-semibold">{opp.title}</h3>
                      </div>
                      <p className="text-text-soft-400 mb-1 text-sm font-medium">
                        Affects: {opp.affects}
                      </p>
                      <p className="text-text-strong-950 mb-1 text-sm font-semibold">
                        Impact: {opp.impact}
                      </p>
                      <p className="text-text-soft-400 mb-1 text-sm font-medium">
                        Difficulty: {opp.difficulty}
                      </p>
                      <p className="text-text-soft-400 text-sm font-medium">
                        Setup time: {opp.setupTime}
                      </p>
                    </div>
                    <Link href="/templates">
                      <Button.Root
                        variant="neutral"
                        mode="stroke"
                        size="small"
                        className="cursor-pointer"
                      >
                        View Solution →
                      </Button.Root>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link href="/opportunities" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium">
                View All 23 Opportunities →
              </Link>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3">
            <Button.Root
              variant="neutral"
              mode="stroke"
              size="small"
              className="cursor-pointer"
            >
              <Button.Icon as={RiDownloadLine} />
              Download Board Report
            </Button.Root>
            <Button.Root
              variant="neutral"
              mode="stroke"
              size="small"
              className="cursor-pointer"
            >
              <Button.Icon as={RiMailLine} />
              Share with Team
            </Button.Root>
            <Link href="/settings/integrations">
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="small"
                className="cursor-pointer"
              >
                <Button.Icon as={RiAddLine} />
                Connect More Tools
              </Button.Root>
            </Link>
            <Button.Root
              variant="neutral"
              mode="stroke"
              size="small"
              className="cursor-pointer"
            >
              <Button.Icon as={RiCalendarLine} />
              Schedule Review
            </Button.Root>
          </div>
        </div>
      </div>
    </div>
  );
}
