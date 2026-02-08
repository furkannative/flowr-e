"use client";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiMenu3Line,
  RiAddLine,
  RiArrowRightLine,
  RiCloseLine,
  RiGraduationCapLine,
  RiLayoutGridLine,
  RiGiftLine,
  RiRobotLine,
  RiGitBranchLine,
  RiCalendarEventLine,
  RiNotificationLine,
} from "@remixicon/react";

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

export default function DashboardPage() {
  const { onMenuClick } = useSidebar();

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-bg-weak-50">
      {/* Header */}
      <div className="border-b border-faded-lighter bg-bg-white-0 px-4 py-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-3">
            <Button.Root
              variant="neutral"
              mode="ghost"
              size="small"
              onClick={onMenuClick}
              className="lg:hidden"
            >
              <Button.Icon as={RiMenu3Line} />
            </Button.Root>
            <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-2xl font-semibold md:text-3xl">
              Welcome back to Flowr
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button.Root
              variant="neutral"
              mode="ghost"
              size="small"
              className="text-primary-base"
            >
              <Button.Icon as={RiNotificationLine} />
              Recent Updates
            </Button.Root>
            <Button.Root
              variant="primary"
              mode="filled"
              size="small"
            >
              <Button.Icon as={RiAddLine} />
              Create Agent
            </Button.Root>
            <Button.Root
              variant="primary"
              mode="filled"
              size="small"
              className="bg-pink-600 hover:bg-pink-700 focus-visible:shadow-button-primary-focus"
            >
              <Button.Icon as={RiAddLine} />
              Create Flow
            </Button.Root>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <button className="text-text-soft-400 hover:text-text-strong-950 transition-colors">
            Show Completed
          </button>
          <button className="text-text-soft-400 hover:text-text-strong-950 transition-colors">
            Don&apos;t Show Again
          </button>
          <button className="text-text-soft-400 hover:text-text-strong-950 transition-colors flex items-center gap-1">
            Remind Me Later
            <RiCloseLine className="size-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 md:px-6 lg:px-8">
        {/* Getting Started Section */}
        <div className="mb-8">
          <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-5 text-lg font-semibold">
            Getting Started
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {gettingStartedCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.id}
                  className="border-faded-lighter bg-bg-white-0 rounded-xl border p-5 transition-all hover:border-faded-base hover:shadow-sm"
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${card.color}`}>
                    <IconComponent className="size-6" />
                  </div>
                  <h3 className="text-text-strong-950 mb-1.5 text-base font-semibold">
                    {card.title}
                  </h3>
                  <p className="text-text-soft-400 mb-4 text-sm font-medium leading-relaxed">
                    {card.description}
                  </p>
                  <Link
                    href="#"
                    className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:opacity-80 ${card.actionColor}`}
                  >
                    {card.actionText}
                    <RiArrowRightLine className="size-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* No Flows with Triggers Section */}
        <div className="border-faded-lighter bg-bg-white-0 rounded-xl border p-6">
          <h3 className="text-text-strong-950 mb-2 text-base font-semibold">
            No Flows with Triggers
          </h3>
          <p className="text-text-soft-400 mb-4 text-sm font-medium">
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
  );
}
