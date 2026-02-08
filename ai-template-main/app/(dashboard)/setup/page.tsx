"use client";
import * as React from "react";
import * as Button from "@/components/ui/button";
import {
  RiRefreshLine,
  RiMapPinLine,
  RiFileListLine,
  RiNotificationLine,
  RiCheckLine,
} from "@remixicon/react";

type SetupStep = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  completed: boolean;
};

const setupSteps: SetupStep[] = [
  {
    id: "connect-inverter",
    title: "Connect your inverter",
    description: "Link your SolarEdge or compatible inverter",
    icon: RiRefreshLine,
    completed: false,
  },
  {
    id: "enter-location",
    title: "Enter your location",
    description: "Set your coordinates for accurate sun tracking",
    icon: RiMapPinLine,
    completed: false,
  },
  {
    id: "configure-tariffs",
    title: "Configure tariffs",
    description: "Add your import/export electricity rates",
    icon: RiFileListLine,
    completed: false,
  },
  {
    id: "setup-notifications",
    title: "Set up notifications",
    description: "Choose how you want to be alerted",
    icon: RiNotificationLine,
    completed: false,
  },
];

export default function SetupPage() {
  const [steps, setSteps] = React.useState(setupSteps);
  const completedCount = steps.filter((s) => s.completed).length;

  const handleComplete = (stepId: string) => {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === stepId ? { ...step, completed: true } : step
      )
    );
  };

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-8">
        <div className="mx-auto w-full max-w-3xl">
          {/* Header */}
          <div className="mb-8 flex flex-col items-center gap-5 lg:mb-10 lg:items-start">
            <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
              <RiRefreshLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full flex-col items-center gap-1.5 lg:items-start">
              <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                Welcome to Flowr!
              </h1>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                Let's get your automation system set up in just a few steps.
              </p>
            </div>
          </div>

          {/* Progress Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-base font-medium">
              Setup progress
            </h2>
            <div className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
              {completedCount}/{steps.length} done
            </div>
          </div>

          {/* Setup Steps */}
          <div className="space-y-3">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isActive = !step.completed && completedCount === index;

              return (
                <div
                  key={step.id}
                  className="flex items-center gap-4 rounded-xl border border-faded-lighter bg-bg-white-0 p-4 transition-all hover:border-faded-base"
                >
                  {/* Icon */}
                  <div
                    className={`
                      flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors
                      ${
                        step.completed
                          ? "bg-green-600"
                          : isActive
                            ? "bg-green-600"
                            : "bg-bg-weak-50"
                      }
                    `}
                  >
                    {step.completed ? (
                      <RiCheckLine className="size-5 text-white" />
                    ) : (
                      <IconComponent
                        className={`
                          size-5 transition-colors
                          ${
                            isActive
                              ? "text-white"
                              : "text-text-soft-400"
                          }
                        `}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`
                        mb-0.5 text-sm font-medium tracking-spacing-tiny-2
                        ${
                          step.completed || isActive
                            ? "text-text-strong-950"
                            : "text-text-sub-600"
                        }
                      `}
                    >
                      {step.title}
                    </h3>
                    <p className="text-text-soft-400 text-xs font-medium tracking-spacing-tiny-2">
                      {step.description}
                    </p>
                  </div>

                  {/* Complete Button */}
                  <div className="flex shrink-0">
                    <Button.Root
                      size="small"
                      variant="neutral"
                      mode={isActive ? "filled" : "lighter"}
                      className={`
                        min-w-[100px] text-sm font-medium tracking-spacing-tiny-2 transition-all
                        ${
                          step.completed
                            ? "bg-green-50 text-green-600 hover:bg-green-100"
                            : isActive
                              ? "bg-green-600 text-white hover:bg-green-500"
                              : "bg-bg-weak-50 text-text-soft-400 hover:bg-bg-sub-300"
                        }
                      `}
                      onClick={() => !step.completed && handleComplete(step.id)}
                      disabled={step.completed}
                    >
                      {step.completed ? (
                        <>
                          <RiCheckLine className="size-4" />
                          Complete
                        </>
                      ) : (
                        "Complete"
                      )}
                    </Button.Root>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Help */}
          <div className="mt-10 border-t border-faded-lighter pt-6 text-center">
            <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
              Need help?{" "}
              <a
                href="#"
                className="text-text-sub-600 underline underline-offset-3 hover:no-underline"
              >
                Chat with us
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
