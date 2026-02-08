"use client";
import * as React from "react";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import * as Input from "@/components/ui/input";
import * as Switch from "@/components/ui/switch";
import Link from "next/link";
import {
  RiMenu3Line,
  RiSettingsLine,
  RiSearchLine,
  RiFlashlightLine,
  RiMailLine,
  RiBuildingLine,
  RiCalendarLine,
  RiMessageLine,
  RiFileListLine,
  RiCustomerServiceLine,
  RiAddLine,
  RiGridLine,
  RiFilterLine,
  RiArrowDownSLine,
} from "@remixicon/react";

interface Integration {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  connected: boolean;
  iconColor: string;
  iconBg: string;
}

const integrations: Integration[] = [
  {
    id: "office365",
    name: "Microsoft Office 365",
    icon: RiFileListLine,
    description: "Seamless collaboration and document management.",
    connected: true,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-50",
  },
  {
    id: "zoom",
    name: "Zoom",
    icon: RiCalendarLine,
    description: "For conducting virtual meetings and interviews.",
    connected: true,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: "slack",
    name: "Slack",
    icon: RiMessageLine,
    description: "For team communication and real-time collaboration.",
    connected: true,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-50",
  },
  {
    id: "trello",
    name: "Trello",
    icon: RiFileListLine,
    description: "For task management and project collaboration.",
    connected: false,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: "monday",
    name: "Monday.com",
    icon: RiFileListLine,
    description: "For project tracking, and HR task management.",
    connected: false,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-50",
  },
  {
    id: "skype",
    name: "Skype",
    icon: RiMessageLine,
    description: "For virtual meetings, and real-time communication.",
    connected: false,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: "zapier",
    name: "Zapier",
    icon: RiFlashlightLine,
    description: "Automate workflows and connect your apps.",
    connected: false,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-50",
  },
  {
    id: "gmail",
    name: "Gmail",
    icon: RiMailLine,
    description: "Analyze email patterns and communication flows.",
    connected: false,
    iconColor: "text-red-600",
    iconBg: "bg-red-50",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    icon: RiBuildingLine,
    description: "Monitor CRM activity and sales workflows.",
    connected: false,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
];

export default function IntegrationsPage() {
  const { onMenuClick } = useSidebar();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeTab, setActiveTab] = React.useState<"all" | "connected" | "disconnected">("all");
  const [integrationStates, setIntegrationStates] = React.useState<Record<string, boolean>>(() => {
    const states: Record<string, boolean> = {};
    integrations.forEach((int) => {
      states[int.id] = int.connected;
    });
    return states;
  });

  const toggleIntegration = (id: string) => {
    setIntegrationStates((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === "connected") {
      return matchesSearch && integrationStates[integration.id];
    } else if (activeTab === "disconnected") {
      return matchesSearch && !integrationStates[integration.id];
    }
    return matchesSearch;
  });

  return (
    <div className="flex h-full flex-col lg:p-1.5 lg:pl-0">
      <div className="border-stroke-soft-200 flex items-center justify-between border-b px-5 py-4 pl-4 lg:hidden">
        <Button.Root variant="neutral" mode="ghost" onClick={onMenuClick} className="size-8 cursor-pointer rounded-lg p-0">
          <Button.Icon as={RiMenu3Line} className="text-text-soft-400 size-5" />
        </Button.Root>
      </div>
      <div className="bg-bg-white-0 lg:border-stroke-soft-200 flex h-full flex-col overflow-auto px-5 py-7 lg:rounded-3xl lg:border lg:p-8">
        <div className="mx-auto w-full max-w-7xl">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="border-faded-lighter flex size-12 items-center justify-center rounded-full border">
                <RiSettingsLine className="size-7 text-green-600/56" />
              </div>
              <div>
                <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-1 text-2xl font-semibold">
                  Integrations
                </h1>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                  Manage your integrations to enhance and automate your workflow.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button.Root
                variant="neutral"
                mode="ghost"
                size="small"
                className="cursor-pointer"
              >
                <RiSearchLine className="size-5 text-text-soft-400" />
              </Button.Root>
              <Button.Root
                variant="neutral"
                mode="ghost"
                size="small"
                className="cursor-pointer"
              >
                <RiSettingsLine className="size-5 text-text-soft-400" />
              </Button.Root>
              <Button.Root
                variant="neutral"
                mode="filled"
                size="small"
                className="tracking-spacing-tiny-2 focus:shadow-button-green-focus cursor-pointer bg-purple-600 text-sm font-medium text-white hover:bg-purple-500"
              >
                <Button.Icon as={RiAddLine} />
                Add Integration
              </Button.Root>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <Input.Root>
                <Input.Wrapper>
                  <Input.Icon as={RiSearchLine} />
                  <Input.Input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </Input.Wrapper>
              </Input.Root>
            </div>
            <div className="flex items-center gap-2">
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="small"
                className="cursor-pointer"
              >
                <Button.Icon as={RiGridLine} />
                1
              </Button.Root>
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="small"
                className="cursor-pointer"
              >
                <Button.Icon as={RiFilterLine} />
                Filter
              </Button.Root>
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="small"
                className="cursor-pointer"
              >
                Sort by
                <Button.Icon as={RiArrowDownSLine} />
              </Button.Root>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6 flex gap-2 border-b border-faded-lighter">
            {(["All Apps", "Connected", "Disconnected"] as const).map((tab) => {
              const tabKey = tab === "All Apps" ? "all" : tab === "Connected" ? "connected" : "disconnected";
              const isActive = activeTab === tabKey;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tabKey)}
                  className={`border-b-2 px-4 pb-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-purple-600 text-purple-600"
                      : "border-transparent text-text-soft-400 hover:text-text-sub-600"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Available Integrations Section */}
          <div>
            <div className="mb-4">
              <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-1 text-lg font-semibold">
                Available Integrations
              </h2>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                Access the integrated tools and apps ready for your HR tasks.
              </p>
            </div>

            {/* Integration Cards Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredIntegrations.map((integration) => {
                const IconComp = integration.icon;
                const isConnected = integrationStates[integration.id];
                return (
                  <div
                    key={integration.id}
                    className="border-faded-lighter relative rounded-xl border bg-bg-white-0 p-6 transition-shadow hover:shadow-lg"
                  >
                    {/* Toggle Switch - Top Right */}
                    <div className="absolute right-4 top-4">
                      <Switch.Root
                        checked={isConnected}
                        onCheckedChange={() => toggleIntegration(integration.id)}
                        className={`cursor-pointer ${
                          isConnected
                            ? "[&>div]:group-data-[state=checked]/switch:!bg-purple-600 [&>div]:group-hover:data-[state=checked]/switch:!bg-purple-600"
                            : ""
                        }`}
                      />
                    </div>

                    {/* Icon - Top Left */}
                    <div className={`${integration.iconBg} mb-4 flex size-16 items-center justify-center rounded-xl`}>
                      <IconComp className={`size-8 ${integration.iconColor}`} />
                    </div>

                    {/* App Name */}
                    <h3 className="text-text-strong-950 mb-2 text-base font-semibold">
                      {integration.name}
                    </h3>

                    {/* Description */}
                    <p className="text-text-soft-400 mb-6 text-sm font-medium">
                      {integration.description}
                    </p>

                    {/* Manage Button - Bottom Center */}
                    <div className="flex justify-center">
                      <Button.Root
                        variant="neutral"
                        mode="stroke"
                        size="small"
                        className="cursor-pointer"
                      >
                        <Button.Icon as={RiSettingsLine} />
                        Manage
                      </Button.Root>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Integrations Section */}
          <div className="mt-12">
            <div className="mb-4">
              <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-1 text-lg font-semibold">
                Upcoming Integrations
              </h2>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                Explore the upcoming tools and apps that will soon be available for your HR tasks.
              </p>
            </div>
            <div className="text-text-soft-400 text-center text-sm font-medium">
              Coming soon...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
