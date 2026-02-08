"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiShieldCheckLine,
  RiEyeOffLine,
  RiUserSettingsLine,
  RiLockLine,
  RiCheckboxCircleLine,
} from "@remixicon/react";

const principles = [
  {
    icon: RiEyeOffLine,
    title: "No Content Reading",
    description: "Flowr never reads the content of your emails, documents, messages, or any other files. We only analyze behavioral patterns and metadata.",
  },
  {
    icon: RiUserSettingsLine,
    title: "No Personal Data Processing",
    description: "Personal data such as names, addresses, phone numbers, or identifiers are never processed or stored in our analysis pipeline.",
  },
  {
    icon: RiLockLine,
    title: "Metadata-Only Analysis",
    description: "Our analysis is based purely on metadata — timestamps, frequencies, tool usage patterns, and workflow sequences. Never the actual content.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Secure by Design",
    description: "All data is encrypted in transit and at rest. We follow SOC 2 Type II compliance standards and undergo regular security audits.",
  },
];

const whatWeAnalyze = [
  "How often tools and applications are used",
  "Workflow patterns and sequences between tools",
  "Task frequency and repetition patterns",
  "Time spent on categories of work (not specific content)",
  "Automation usage rates across departments",
  "Context switching frequency between applications",
];

const whatWeNever = [
  "Read email content, chat messages, or documents",
  "Access file contents or attachments",
  "Process personal identification information",
  "Track individual employee behavior for surveillance",
  "Share data with third parties for advertising",
  "Store raw data beyond the analysis period",
];

export default function PrivacyPage() {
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
              <RiShieldCheckLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Privacy & Trust
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                How Flowr protects your data while delivering automation intelligence
              </p>
            </div>
          </div>

          {/* Privacy Principles */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">Core Principles</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {principles.map((p) => {
                const IconComp = p.icon;
                return (
                  <div key={p.title} className="rounded-xl border border-faded-lighter p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 mb-3">
                      <IconComp className="size-5 text-green-600" />
                    </div>
                    <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-1">{p.title}</h3>
                    <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium leading-relaxed">{p.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two Columns: What We Do / Don't */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* What We Analyze */}
            <div className="rounded-xl border border-faded-lighter p-5">
              <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-3">
                ✓ What We Analyze
              </h3>
              <div className="space-y-2.5">
                {whatWeAnalyze.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <RiCheckboxCircleLine className="size-4 text-green-600 mt-0.5 shrink-0" />
                    <p className="text-text-sub-600 tracking-spacing-tiny-2 text-xs font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What We Never Do */}
            <div className="rounded-xl border border-red-100 bg-red-50/20 p-5">
              <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-3">
                ✕ What We Never Do
              </h3>
              <div className="space-y-2.5">
                {whatWeNever.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <RiEyeOffLine className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <p className="text-text-sub-600 tracking-spacing-tiny-2 text-xs font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
