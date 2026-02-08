"use client";
import * as React from "react";
import { useState } from "react";
import { useSidebar } from "@/contexts/sidebar-context";
import * as Button from "@/components/ui/button";
import * as Input from "@/components/ui/input";
import Link from "next/link";
import {
  RiMenu3Line,
  RiFileListLine,
  RiSearchLine,
  RiStarFill,
  RiFlashlightLine,
  RiMailLine,
  RiArrowRightSLine,
  RiFilterLine,
} from "@remixicon/react";

interface Template {
  id: string;
  title: string;
  description: string;
  department: string[];
  impact: string;
  value: string;
  difficulty: string;
  setupTime: string;
  platform: string;
  rating: number;
  companies: number;
  usage: string;
}

const templates: Template[] = [
  {
    id: "crm-data-entry",
    title: "CRM Data Entry Automation",
    department: ["Sales", "Support"],
    description: "Automatically update CRM from emails, meetings, and other sources. Eliminates manual data entry.",
    impact: "62 hrs/month for your team",
    value: "$3,100/month value",
    difficulty: "⭐ Easy",
    setupTime: "~20 minutes",
    platform: "Zapier (recommended) or Make",
    rating: 4.8,
    companies: 347,
    usage: "87% use this",
  },
  {
    id: "email-followup",
    title: "Email Follow-up Sequences",
    department: ["Sales", "Marketing"],
    description: "Automatically send personalized follow-up emails based on triggers and timing rules.",
    impact: "48 hrs/month for your team",
    value: "$2,400/month value",
    difficulty: "⭐ Easy",
    setupTime: "~30 minutes",
    platform: "Make (recommended) or Zapier",
    rating: 4.6,
    companies: 289,
    usage: "79% use this",
  },
  {
    id: "ticket-classification",
    title: "Support Ticket Classification",
    department: ["Support"],
    description: "Automatically categorize and route support tickets based on content analysis.",
    impact: "90 hrs/month for your team",
    value: "$4,500/month value",
    difficulty: "⭐⭐ Medium",
    setupTime: "~2 hours for team",
    platform: "Zapier or n8n",
    rating: 4.5,
    companies: 156,
    usage: "68% use this",
  },
];

export default function TemplatesPage() {
  const { onMenuClick } = useSidebar();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || template.department.includes(selectedDepartment);
    const matchesDifficulty = selectedDifficulty === "all" || 
      (selectedDifficulty === "easy" && template.difficulty.includes("Easy")) ||
      (selectedDifficulty === "medium" && template.difficulty.includes("Medium"));
    return matchesSearch && matchesDepartment && matchesDifficulty;
  });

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
                <RiFileListLine className="size-7 text-green-600/56" />
              </div>
              <div>
                <h1 className="text-text-strong-950 tracking-spacing-tiny-1 text-lg/snug font-medium">
                  Automation Templates
                </h1>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                  Discover proven automations for your team
                </p>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 flex flex-col gap-4">
            <div className="flex-1">
              <Input.Root>
                <Input.Wrapper>
                  <Input.Icon as={RiSearchLine} />
                  <Input.Input
                    type="text"
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </Input.Wrapper>
              </Input.Root>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <RiFilterLine className="text-text-soft-400 size-4" />
                <span className="text-text-soft-400 text-sm font-medium">Department:</span>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="border-faded-lighter rounded-lg border bg-bg-white-0 px-3 py-1.5 text-sm"
                >
                  <option value="all">All</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Support">Support</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-text-soft-400 text-sm font-medium">Difficulty:</span>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="border-faded-lighter rounded-lg border bg-bg-white-0 px-3 py-1.5 text-sm"
                >
                  <option value="all">All</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                </select>
              </div>
            </div>
          </div>

          {/* Recommended Templates */}
          <div className="mb-8">
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              RECOMMENDED FOR YOU (Based on gaps identified)
            </h2>
            <div className="space-y-4">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="border-faded-lighter rounded-xl border bg-bg-white-0 p-6 transition-shadow hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="text-text-strong-950 text-lg font-semibold">
                          🎯 {template.title}
                        </h3>
                      </div>
                      <p className="text-text-soft-400 mb-3 text-sm font-medium">
                        For: {template.department.join(", ")}
                      </p>
                      <p className="text-text-strong-950 mb-4 text-sm font-medium">
                        What it does:
                      </p>
                      <p className="text-text-soft-400 mb-4 text-sm font-medium">
                        {template.description}
                      </p>
                      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                          <p className="text-text-strong-950 text-sm font-semibold">
                            Impact: ⏱️ {template.impact}
                          </p>
                          <p className="text-text-strong-950 text-sm font-semibold">
                            💰 {template.value}
                          </p>
                        </div>
                        <div>
                          <p className="text-text-soft-400 text-sm font-medium">
                            Setup: {template.difficulty} • {template.setupTime}
                          </p>
                          <p className="text-text-soft-400 text-sm font-medium">
                            Platform: {template.platform}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <RiStarFill
                              key={i}
                              className={`size-4 ${
                                i < Math.floor(template.rating)
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="text-text-strong-950 ml-1 text-sm font-medium">
                            {template.rating}/5.0
                          </span>
                        </div>
                        <span className="text-text-soft-400 text-sm font-medium">
                          ({template.companies} companies) • {template.usage}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col gap-2">
                      <Link href={`/templates/${template.id}`}>
                        <Button.Root
                          variant="neutral"
                          mode="stroke"
                          size="small"
                          className="cursor-pointer"
                        >
                          View Details →
                        </Button.Root>
                      </Link>
                      <Button.Root
                        variant="neutral"
                        mode="filled"
                        size="small"
                        className="tracking-spacing-tiny-2 focus:shadow-button-green-focus cursor-pointer bg-green-600 text-sm font-medium text-white hover:bg-green-500"
                      >
                        Deploy
                      </Button.Root>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Templates */}
          <div>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-base font-medium">
              ALL TEMPLATES ({templates.length} available)
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="border-faded-lighter rounded-xl border bg-bg-white-0 p-4 transition-shadow hover:shadow-lg"
                >
                  <h3 className="text-text-strong-950 mb-2 text-base font-semibold">
                    {template.title}
                  </h3>
                  <p className="text-text-soft-400 mb-3 text-xs font-medium line-clamp-2">
                    {template.description}
                  </p>
                  <div className="mb-3 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <RiStarFill
                        key={i}
                        className={`size-3 ${
                          i < Math.floor(template.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-text-soft-400 ml-1 text-xs">
                      {template.rating}
                    </span>
                  </div>
                  <Link href={`/templates/${template.id}`}>
                    <Button.Root
                      variant="neutral"
                      mode="stroke"
                      size="small"
                      className="w-full cursor-pointer"
                    >
                      View Details →
                    </Button.Root>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
