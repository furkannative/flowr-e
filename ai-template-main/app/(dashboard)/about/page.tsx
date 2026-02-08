"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import {
  RiMenu3Line,
  RiRocketLine,
  RiEyeLine,
  RiLineChartLine,
  RiLightbulbLine,
  RiShieldCheckLine,
  RiBarChartBoxLine,
  RiTimeLine,
  RiCheckboxCircleLine,
} from "@remixicon/react";

const capabilities = [
  {
    icon: RiBarChartBoxLine,
    title: "Measure Automation Level",
    description: "Understand how much of your business operations are automated vs manual.",
  },
  {
    icon: RiEyeLine,
    title: "Detect Manual Work Loss",
    description: "Identify hidden inefficiencies and time-consuming manual processes.",
  },
  {
    icon: RiLightbulbLine,
    title: "Discover Automation Opportunities",
    description: "Calculate and prioritize the best automation candidates across your organization.",
  },
  {
    icon: RiLineChartLine,
    title: "Executive Visibility",
    description: "Provide C-level leaders with data-driven insights for strategic decisions.",
  },
  {
    icon: RiTimeLine,
    title: "Actionable Recommendations",
    description: "Turn analysis into concrete actions that deliver measurable business impact.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Privacy-First Analysis",
    description: "Content is never read. Only behavior and metadata are analyzed for insights.",
  },
];

export default function AboutPage() {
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
              <RiRocketLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Product Purpose
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left max-w-2xl">
                Flowr is an executive intelligence platform that measures automation levels, detects manual work loss, and reveals automation opportunities by analyzing business behavior.
              </p>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mb-8 rounded-xl border border-faded-lighter bg-green-50/50 p-6">
            <div className="flex items-start gap-3">
              <RiCheckboxCircleLine className="size-5 text-green-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-1">
                  Core Mission
                </h3>
                <p className="text-text-sub-600 tracking-spacing-tiny-2 text-sm">
                  Make invisible inefficiency visible. Help companies understand their automation posture and take data-driven actions to improve operational efficiency.
                </p>
              </div>
            </div>
          </div>

          {/* Capabilities */}
          <div className="mb-6">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium mb-4">
              Key Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {capabilities.map((cap) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="flex items-start gap-4 rounded-xl border border-faded-lighter p-4 transition-all hover:border-faded-base"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50">
                    <IconComp className="size-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-1">
                      {cap.title}
                    </h3>
                    <p className="text-text-soft-400 tracking-spacing-tiny-2 text-xs font-medium">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Privacy Notice */}
          <div className="mt-8 rounded-xl border border-faded-lighter p-6">
            <div className="flex items-start gap-3">
              <RiShieldCheckLine className="size-5 text-green-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-text-strong-950 tracking-spacing-tiny-2 text-sm font-medium mb-1">
                  Privacy-First Approach
                </h3>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm">
                  Flowr never reads content. Only behavior patterns and metadata are analyzed. No personal data is processed — ensuring secure, compliant analysis with minimum data access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
