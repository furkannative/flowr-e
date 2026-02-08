"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiInformationLine,
  RiCloseCircleLine,
  RiCheckboxCircleLine,
} from "@remixicon/react";

const whatWeAre = [
  "An automation visibility and intelligence platform",
  "A measurement tool for automation coverage and efficiency",
  "An opportunity detection and recommendation engine",
  "An executive decision support system",
  "A privacy-first behavioral analytics solution",
];

const whatWeAreNot = [
  { title: "Not an Automation Execution Tool", description: "Flowr does not build, deploy, or run automations. We measure, analyze, and recommend." },
  { title: "Not a Content Analysis Tool", description: "We never read or analyze the content of your files, emails, or messages." },
  { title: "Not a Decision Maker", description: "Flowr provides data and recommendations. Final decisions always remain with your team." },
  { title: "Not a Surveillance Tool", description: "We don't track individual behavior for monitoring purposes. Our focus is organizational efficiency." },
  { title: "Not a Replacement for Strategy", description: "Flowr supports your automation strategy with data — it doesn't replace strategic thinking." },
];

const risks = [
  { risk: "Prediction accuracy may vary", mitigation: "Continuous model refinement based on actual outcomes" },
  { risk: "Data access resistance from teams", mitigation: "Privacy-first approach with transparent data usage" },
  { risk: "Automation recommendations may not be adopted", mitigation: "ROI-focused prioritization to demonstrate value" },
  { risk: "Executive adoption may take time", mitigation: "Quick-win demonstrations and phased rollout" },
];

export default function LimitsPage() {
  const { onMenuClick } = useSidebar();

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="border-stroke-soft-200 flex items-center justify-between border-b px-5 py-4 pl-4 lg:hidden">
        <Button.Root variant="neutral" mode="ghost" onClick={onMenuClick} className="size-8 cursor-pointer rounded-lg p-0">
          <Button.Icon as={RiMenu3Line} className="text-text-soft-400 size-5" />
        </Button.Root>
      </div>
      <div className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-8" style={{ scrollbarWidth: "none" }}>
        <div className="mx-auto w-full max-w-3xl">
          {/* Header */}
          <div className="mb-8 flex flex-col items-center gap-5 lg:mb-10 lg:items-start">
            <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
              <RiInformationLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Product Boundaries
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Understanding what Flowr does and doesn&apos;t do
              </p>
            </div>
          </div>

          {/* What We Are */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">What Flowr Is</h2>
            <div className="rounded-xl border border-faded-lighter p-5">
              <div className="space-y-3">
                {whatWeAre.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <RiCheckboxCircleLine className="size-4 text-green-600 mt-0.5 shrink-0" />
                    <p className="text-text-sub-600 tracking-spacing-tiny-2 text-sm font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What We Are Not */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">What Flowr Is Not</h2>
            <div className="space-y-3">
              {whatWeAreNot.map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-faded-lighter p-4">
                  <RiCloseCircleLine className="size-5 text-red-400 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-0.5">{item.title}</h3>
                    <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Known Risks */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Known Risks & Mitigations</h2>
            <div className="space-y-3">
              {risks.map((r) => (
                <div key={r.risk} className="rounded-xl border border-faded-lighter p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <RiInformationLine className="size-4 text-orange-500 mt-0.5 shrink-0" />
                    <p className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium">{r.risk}</p>
                  </div>
                  <div className="flex items-start gap-2 ml-6">
                    <RiCheckboxCircleLine className="size-3.5 text-green-600 mt-0.5 shrink-0" />
                    <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">{r.mitigation}</p>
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
