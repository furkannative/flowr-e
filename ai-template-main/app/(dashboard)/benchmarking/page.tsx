"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiScales3Line,
  RiArrowUpSLine,
  RiArrowDownSLine,
} from "@remixicon/react";

const companyVsIndustry = [
  { metric: "Automation Coverage", company: "42%", industry: "38%", diff: "+4%", better: true },
  { metric: "Manual Work Ratio", company: "58%", industry: "62%", diff: "-4%", better: true },
  { metric: "Efficiency Score", company: "57%", industry: "52%", diff: "+5%", better: true },
  { metric: "Automation ROI", company: "3.2x", industry: "2.8x", diff: "+0.4", better: true },
  { metric: "Maturity Score", company: "2.4/5", industry: "2.6/5", diff: "-0.2", better: false },
  { metric: "Time to Automate", company: "4.2 wks", industry: "3.8 wks", diff: "+0.4", better: false },
];

const departmentBenchmark = [
  { dept: "Engineering", company: 67, benchmark: 72, diff: -5 },
  { dept: "Operations", company: 51, benchmark: 48, diff: 3 },
  { dept: "Support", company: 45, benchmark: 42, diff: 3 },
  { dept: "Finance", company: 39, benchmark: 44, diff: -5 },
  { dept: "Marketing", company: 34, benchmark: 36, diff: -2 },
  { dept: "Sales", company: 28, benchmark: 32, diff: -4 },
  { dept: "HR", company: 22, benchmark: 28, diff: -6 },
];

const maturityComparison = [
  { category: "Strategy & Governance", company: 2, peers: 3 },
  { category: "Technology Adoption", company: 3, peers: 3 },
  { category: "Process Optimization", company: 2, peers: 2 },
  { category: "Data & Analytics", company: 2, peers: 3 },
  { category: "Culture & Training", company: 1, peers: 2 },
];

export default function BenchmarkingPage() {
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
              <RiScales3Line className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Benchmarking
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Compare your automation performance against industry standards and peers
              </p>
            </div>
          </div>

          {/* Company vs Industry */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Company vs Industry</h2>
            <div className="rounded-xl border border-faded-lighter overflow-hidden">
              <div className="grid grid-cols-4 gap-0 border-b border-faded-lighter bg-bg-weak-50 px-4 py-2.5">
                <span className="text-text-soft-400 text-xs font-medium">Metric</span>
                <span className="text-text-soft-400 text-xs font-medium text-center">Your Company</span>
                <span className="text-text-soft-400 text-xs font-medium text-center">Industry Avg.</span>
                <span className="text-text-soft-400 text-xs font-medium text-center">Difference</span>
              </div>
              {companyVsIndustry.map((item) => (
                <div key={item.metric} className="grid grid-cols-4 gap-0 border-b border-faded-lighter last:border-b-0 px-4 py-3">
                  <span className="text-text-strong-950 text-sm font-medium">{item.metric}</span>
                  <span className="text-text-strong-950 text-sm font-semibold text-center">{item.company}</span>
                  <span className="text-text-soft-400 text-sm font-medium text-center">{item.industry}</span>
                  <span className={`flex items-center justify-center text-sm font-semibold ${item.better ? "text-green-600" : "text-red-500"}`}>
                    {item.better ? <RiArrowUpSLine className="size-3.5" /> : <RiArrowDownSLine className="size-3.5" />}
                    {item.diff}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Department vs Benchmark */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Department vs Benchmark</h2>
            <div className="space-y-3">
              {departmentBenchmark.map((d) => (
                <div key={d.dept} className="rounded-xl border border-faded-lighter p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{d.dept}</span>
                    <span className={`flex items-center text-xs font-medium ${d.diff >= 0 ? "text-green-600" : "text-red-500"}`}>
                      {d.diff >= 0 ? <RiArrowUpSLine className="size-3.5" /> : <RiArrowDownSLine className="size-3.5" />}
                      {d.diff >= 0 ? "+" : ""}{d.diff}% vs benchmark
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-text-soft-400 text-[10px] w-16 shrink-0">You</span>
                      <div className="flex-1 h-2 rounded-full bg-gray-100">
                        <div className="h-full rounded-full bg-green-500" style={{ width: `${d.company}%` }} />
                      </div>
                      <span className="text-text-strong-950 text-xs font-semibold w-8 text-right">{d.company}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-text-soft-400 text-[10px] w-16 shrink-0">Benchmark</span>
                      <div className="flex-1 h-2 rounded-full bg-gray-100">
                        <div className="h-full rounded-full bg-blue-400" style={{ width: `${d.benchmark}%` }} />
                      </div>
                      <span className="text-text-sub-600 text-xs font-semibold w-8 text-right">{d.benchmark}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Maturity Comparison */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Automation Maturity vs Peers</h2>
            <div className="space-y-3">
              {maturityComparison.map((m) => (
                <div key={m.category} className="flex items-center gap-4 rounded-xl border border-faded-lighter p-4">
                  <div className="flex-1">
                    <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-2">{m.category}</p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div key={level} className={`h-2 flex-1 rounded-full ${level <= m.company ? "bg-green-500" : "bg-gray-100"}`} />
                      ))}
                    </div>
                    <p className="text-[10px] text-text-soft-400 mt-1">Your score: {m.company}/5</p>
                  </div>
                  <div className="w-px h-10 bg-gray-200" />
                  <div className="flex-1">
                    <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium mb-2">Peers</p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div key={level} className={`h-2 flex-1 rounded-full ${level <= m.peers ? "bg-blue-400" : "bg-gray-100"}`} />
                      ))}
                    </div>
                    <p className="text-[10px] text-text-soft-400 mt-1">Peer avg: {m.peers}/5</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
