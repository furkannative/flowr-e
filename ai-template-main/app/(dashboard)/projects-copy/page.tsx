"use client";

import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiMenu3Line,
  RiArrowRightLine,
  RiGraduationCapLine,
  RiLayoutGridLine,
  RiGiftLine,
  RiRobotLine,
  RiGitBranchLine,
  RiCalendarEventLine,
} from "@remixicon/react";
import { useSidebar } from "@/contexts/sidebar-context";

const gettingStartedCards = [
  {
    id: "agent",
    icon: RiRobotLine,
    title: "Build Your First Agent",
    description: "Build your first agent with Flowr",
    actionText: "Start Building",
    color: "bg-purple-100 text-purple-600",
    actionColor: "text-purple-600",
  },
  {
    id: "flow",
    icon: RiGitBranchLine,
    title: "Build Your First Flow",
    description: "Automate your first workflow with Flowr",
    actionText: "Start Building",
    color: "bg-blue-100 text-blue-600",
    actionColor: "text-blue-600",
  },
  {
    id: "schedule",
    icon: RiCalendarEventLine,
    title: "Schedule a Flow to Run",
    description: "Schedule a flow to run on a schedule",
    actionText: "Schedule Now",
    color: "bg-pink-100 text-pink-600",
    actionColor: "text-pink-600",
  },
  {
    id: "university",
    icon: RiGraduationCapLine,
    title: "Join Flowr University",
    description: "Learn how to use Flowr to its full potential",
    actionText: "Start Learning",
    color: "bg-purple-100 text-purple-600",
    actionColor: "text-blue-600",
  },
  {
    id: "templates",
    icon: RiLayoutGridLine,
    title: "Explore the Templates Gallery",
    description: "Explore pre-built templates shared by Flowr",
    actionText: "Explore Templates",
    color: "bg-orange-100 text-orange-600",
    actionColor: "text-orange-600",
  },
  {
    id: "credits",
    icon: RiGiftLine,
    title: "Earn Free Credits",
    description: "Earn free credits for completing tasks and referring friends",
    actionText: "Earn Credits",
    color: "bg-pink-100 text-pink-600",
    actionColor: "text-pink-600",
  },
];

export default function ProjectsCopyPage() {
  const { onMenuClick } = useSidebar();

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="border-stroke-soft-200 flex items-center justify-between border-b px-5 py-4 pl-4 lg:hidden">
        <Button.Root
          variant="neutral"
          mode="ghost"
          onClick={onMenuClick}
          className="size-8 cursor-pointer rounded-lg p-0"
        >
          <Button.Icon as={RiMenu3Line} className="text-text-soft-400 size-5" />
        </Button.Root>
      </div>
      <div
        className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-18"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="mx-auto w-full lg:max-w-175 lg:min-w-175">
          <div className="mb-7 flex flex-col items-center gap-5 lg:mb-5 lg:items-start">
            <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
              <RiRobotLine className="size-7 text-green-600/56" />
            </div>
            <div className="flex w-full items-center justify-center lg:justify-between">
              <div className="flex flex-col items-center gap-1.5 lg:items-start">
                <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                  Getting Started
                </h1>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-center text-sm font-medium lg:text-left">
                  Start building with Flowr and explore all the possibilities
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {gettingStartedCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.id}
                  className="bg-bg-white-0 shadow-custom-input group rounded-20 hover:bg-bg-weak-50 relative flex flex-col transition-all duration-200 hover:shadow-none"
                >
                  <div className="flex flex-col gap-5 p-5 lg:gap-6 lg:p-6">
                    <div className="flex items-center">
                      <div className={`flex size-12 items-center justify-center rounded-lg ${card.color}`}>
                        <IconComponent className="size-6" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-text-strong-950 tracking-spacing-tiny-4: text-sm font-medium lg:text-base">
                        {card.title}
                      </h3>
                      <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                        {card.description}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href="#"
                        className={`text-sm font-medium transition-colors hover:opacity-80 ${card.actionColor}`}
                      >
                        {card.actionText}
                      </Link>
                      <RiArrowRightLine className={`size-4 ${card.actionColor}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 bg-bg-white-0 shadow-custom-input rounded-20 p-5 lg:p-6">
            <h3 className="text-text-strong-950 tracking-spacing-tiny-4: mb-2 text-sm font-medium lg:text-base">
              No Flows with Triggers
            </h3>
            <p className="text-text-soft-400 tracking-spacing-tiny-2 mb-4 text-sm font-medium">
              Create a flow with a trigger to get started.
            </p>
            <Link
              href="#"
              className="text-text-soft-400 inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-text-strong-950"
            >
              What are Triggers?
              <RiArrowRightLine className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
