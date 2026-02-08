"use client";
import * as React from "react";
import * as Button from "@/components/ui/button";
import Link from "next/link";
import {
  RiDashboardLine,
  RiBarChartBoxLine,
  RiLightbulbLine,
  RiFileTextLine,
  RiShieldCheckLine,
  RiArrowRightSLine,
  RiCheckLine,
  RiStarFill,
  RiBuildingLine,
  RiUserLine,
  RiTimeLine,
  RiMoneyDollarCircleLine,
  RiFlashlightLine,
  RiLockLine,
  RiCloudLine,
  RiSettingsLine,
} from "@remixicon/react";

const Logo = ({ className }: { className?: string }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M17.92 0.00800058C30.784 0.147208 32 1.9985 32 15.9992L31.9904 17.9193C31.8512 30.7839 30 32 16 32L14.08 31.9904C1.8272 31.8576 0.1424 30.1727 0.00960007 17.9177L0 15.5048L0.00960007 14.0807C0.1456 1.52007 1.9136 0.0640032 15.0208 0L17.9184 0.00800058H17.92ZM10 7.9988H9.0672C8.8115 7.99865 8.56425 8.09032 8.37044 8.25712C8.17663 8.42392 8.04915 8.65477 8.0112 8.90765L8 9.06605V14.9319C8 15.468 8.3952 15.9112 8.9088 15.988L9.0672 15.9992H10C11.536 15.9991 13.0136 16.588 14.1283 17.6448C15.243 18.7015 15.9101 20.1456 15.992 21.6795L16 21.9995V22.9323C16 23.4684 16.3952 23.9116 16.9088 23.9884L17.0672 23.9996H22.9328C23.1885 23.9998 23.4358 23.9081 23.6296 23.7413C23.8234 23.5745 23.9508 23.3436 23.9888 23.0908L24 22.9323V21.9995C23.9999 18.3578 22.581 14.8595 20.0443 12.2468C17.5076 9.63404 14.0527 8.11258 10.4128 8.0052L10 7.9988Z"
      fill="currentColor"
    />
  </svg>
);

const features = [
  {
    icon: RiDashboardLine,
    title: "Executive Dashboard",
    description: "Real-time automation visibility with company-wide metrics, trends, and efficiency snapshots.",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: RiBarChartBoxLine,
    title: "Work Analysis Panel",
    description: "Measure manual vs automated work distribution, identify repetitive tasks, and analyze workflow patterns.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: RiLightbulbLine,
    title: "Automation Opportunities",
    description: "Discover automation-ready tasks with priority ranking, estimated time savings, and impact analysis.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    icon: RiFileTextLine,
    title: "Executive Reports",
    description: "Automated reports with automation coverage, critical inefficiencies, and strategic insights.",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: RiShieldCheckLine,
    title: "Privacy-First Analysis",
    description: "Content is never read. Only behavior and metadata are analyzed for secure, trusted insights.",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
  {
    icon: RiMoneyDollarCircleLine,
    title: "ROI & Impact Tracking",
    description: "Measure automation ROI, cost savings, time impact, and department-level efficiency gains.",
    color: "text-teal-600",
    bgColor: "bg-teal-50",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Connect Your Tools",
    description: "Integrate with your existing apps and platforms. Flowr analyzes work behavior without reading content.",
    icon: RiSettingsLine,
  },
  {
    step: "2",
    title: "Measure Automation",
    description: "Get real-time visibility into automation coverage, manual work percentage, and opportunity areas.",
    icon: RiBarChartBoxLine,
  },
  {
    step: "3",
    title: "Take Action",
    description: "Receive actionable recommendations with priority rankings, estimated ROI, and implementation guidance.",
    icon: RiLightbulbLine,
  },
];

const enterpriseFeatures = [
  {
    icon: RiShieldCheckLine,
    title: "Privacy-First Model",
    description: "Content is never read. Only behavior and metadata analysis.",
  },
  {
    icon: RiLockLine,
    title: "Access Controls",
    description: "Role-based permissions and department-level visibility.",
  },
  {
    icon: RiCloudLine,
    title: "Secure Infrastructure",
    description: "Enterprise-grade security and data protection.",
  },
  {
    icon: RiBarChartBoxLine,
    title: "Audit Logging",
    description: "Complete activity tracking and compliance reporting.",
  },
  {
    icon: RiSettingsLine,
    title: "Custom Integrations",
    description: "Connect with your existing automation tools and platforms.",
  },
  {
    icon: RiDashboardLine,
    title: "Executive Support",
    description: "Dedicated support for C-level decision making.",
  },
  {
    icon: RiFileTextLine,
    title: "Custom Reports",
    description: "Tailored reporting for your organization's needs.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-white-0">
      {/* Header */}
      <header className="border-b border-faded-lighter sticky top-0 z-50 bg-bg-white-0/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="text-text-strong-950 size-8" />
            <span className="text-text-strong-950 text-xl font-semibold">Flowr</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/about" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
              Product
            </Link>
            <Link href="/executive-dashboard" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
              Dashboard
            </Link>
            <Link href="/reports" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
              Reports
            </Link>
            <Link href="/privacy" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
              Privacy
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="small"
                className="tracking-spacing-tiny-2 text-text-soft-400 hover:!text-text-sub-600 hidden cursor-pointer text-sm font-medium md:flex"
              >
                Sign in
              </Button.Root>
            </Link>
            <Link href="/register">
              <Button.Root
                variant="neutral"
                mode="filled"
                size="small"
                className="tracking-spacing-tiny-2 focus:shadow-button-green-focus cursor-pointer bg-green-600 text-sm font-medium text-white hover:bg-green-500"
              >
                Get started
              </Button.Root>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-24 lg:py-32">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-4xl font-semibold md:text-5xl lg:text-6xl">
            The AI automation intelligence platform
            <br />
            <span className="text-green-600">built for executives</span>
          </h1>
          <p className="text-text-soft-400 tracking-spacing-tiny-2 mb-8 max-w-2xl text-base font-medium md:text-lg">
            Measure automation coverage, identify manual work loss, and discover automation opportunities.
            <br />
            Executive-level visibility into your company's efficiency.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/register">
              <Button.Root
                variant="neutral"
                mode="filled"
                size="medium"
                className="tracking-spacing-tiny-2 focus:shadow-button-green-focus w-full cursor-pointer bg-green-600 text-base font-medium text-white hover:bg-green-500 sm:w-auto"
              >
                Get started for free
              </Button.Root>
            </Link>
            <Link href="/onboarding">
              <Button.Root
                variant="neutral"
                mode="stroke"
                size="medium"
                className="tracking-spacing-tiny-2 text-text-soft-400 hover:!text-text-sub-600 w-full cursor-pointer text-base font-medium sm:w-auto"
              >
                Contact sales
              </Button.Root>
            </Link>
          </div>
        </div>

        {/* Hero Visual - Dashboard Preview */}
        <div className="mt-12 rounded-2xl border border-faded-lighter bg-gradient-to-br from-green-50 to-blue-50 p-8 shadow-lg">
          <div className="bg-bg-white-0 rounded-xl border border-faded-lighter p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-green-50 flex size-10 items-center justify-center rounded-lg">
                  <RiDashboardLine className="size-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-text-strong-950 text-sm font-semibold">Executive Dashboard</h3>
                  <p className="text-text-soft-400 text-xs">Company-wide automation visibility</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: "Automation Coverage", value: "42%", color: "text-green-600" },
                { label: "Manual Work", value: "58%", color: "text-orange-600" },
                { label: "Opportunity", value: "31%", color: "text-blue-600" },
                { label: "Maturity Score", value: "2.4/5", color: "text-purple-600" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-faded-lighter bg-bg-white-0 p-3">
                  <p className="text-text-soft-400 mb-1 text-xs font-medium">{stat.label}</p>
                  <p className={`text-xl font-semibold ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-t border-faded-lighter bg-bg-weak-50 py-12">
        <div className="mx-auto w-full max-w-7xl px-5">
          <p className="text-text-soft-400 tracking-spacing-tiny-2 mb-6 text-center text-sm font-medium">
            Trusted by leading companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {["Fortune 500", "Tech Leaders", "Enterprise Teams", "Operations Leaders"].map((company) => (
              <div key={company} className="text-text-soft-400 text-sm font-medium">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-3xl font-semibold md:text-4xl">
            Everything you need to measure automation
          </h2>
          <p className="text-text-soft-400 tracking-spacing-tiny-2 mx-auto max-w-2xl text-base font-medium">
            Complete visibility into your company's automation coverage, manual work, and opportunities.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const IconComp = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-faded-lighter bg-bg-white-0 p-6 transition-shadow hover:shadow-lg"
              >
                <div className={`${feature.bgColor} mb-4 flex size-12 items-center justify-center rounded-lg`}>
                  <IconComp className={`size-6 ${feature.color}`} />
                </div>
                <h3 className="text-text-strong-950 tracking-spacing-tiny-1 mb-2 text-lg font-semibold">
                  {feature.title}
                </h3>
                <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-faded-lighter bg-bg-weak-50 py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5">
          <div className="mb-4 text-center">
            <p className="text-text-soft-400 tracking-spacing-tiny-2 mb-2 text-sm font-medium">
              Get started in 3 easy steps
            </p>
            <h2 className="text-text-strong-950 tracking-spacing-tiny-1 text-3xl font-semibold md:text-4xl">
              How Flowr works
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {howItWorks.map((step) => {
              const IconComp = step.icon;
              return (
                <div key={step.step} className="flex flex-col items-center text-center">
                  <div className="bg-green-50 mb-4 flex size-16 items-center justify-center rounded-full">
                    <IconComp className="size-8 text-green-600" />
                  </div>
                  <div className="text-text-soft-400 mb-2 text-sm font-medium">Step {step.step}</div>
                  <h3 className="text-text-strong-950 tracking-spacing-tiny-1 mb-3 text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Ready */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-text-strong-950 tracking-spacing-tiny-1 mb-4 text-3xl font-semibold md:text-4xl">
            Enterprise ready
          </h2>
          <p className="text-text-soft-400 tracking-spacing-tiny-2 mx-auto max-w-2xl text-base font-medium">
            Built for security, privacy, and scale. Trusted by executives and operations leaders.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {enterpriseFeatures.map((feature) => {
            const IconComp = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex items-start gap-4 rounded-xl border border-faded-lighter bg-bg-white-0 p-6"
              >
                <div className="bg-green-50 flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <IconComp className="size-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-text-strong-950 tracking-spacing-tiny-1 mb-1 text-base font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-faded-lighter bg-gradient-to-br from-green-600 to-blue-600 py-16 md:py-24">
        <div className="mx-auto w-full max-w-4xl px-5 text-center">
          <h2 className="mb-4 text-3xl font-semibold text-white md:text-4xl">
            Everyone's talking about automation.
            <br />
            Give your team the visibility to measure it.
          </h2>
          <p className="mb-8 text-lg text-white/90">
            Tasks analyzed to date: <span className="font-semibold">721,787,480</span>
          </p>
          <Link href="/register">
            <Button.Root
              variant="neutral"
              mode="filled"
              size="medium"
              className="tracking-spacing-tiny-2 focus:shadow-button-green-focus cursor-pointer bg-white text-base font-medium text-green-600 hover:bg-gray-50"
            >
              Get started for free
            </Button.Root>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-faded-lighter bg-bg-weak-50 py-12">
        <div className="mx-auto w-full max-w-7xl px-5">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
            <div className="col-span-2 md:col-span-1 lg:col-span-2">
              <Link href="/" className="mb-4 flex items-center gap-2">
                <Logo className="text-text-strong-950 size-8" />
                <span className="text-text-strong-950 text-xl font-semibold">Flowr</span>
              </Link>
              <p className="text-text-soft-400 tracking-spacing-tiny-2 text-sm font-medium">
                AI automation intelligence platform for executives.
              </p>
            </div>
            <div>
              <h4 className="text-text-strong-950 mb-3 text-sm font-semibold">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/executive-dashboard" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/reports" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    Reports
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-text-strong-950 mb-3 text-sm font-semibold">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/limits" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    Limits
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-text-strong-950 mb-3 text-sm font-semibold">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/trends" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    Trends
                  </Link>
                </li>
                <li>
                  <Link href="/benchmarking" className="text-text-soft-400 hover:text-text-sub-600 text-sm font-medium transition-colors">
                    Benchmarking
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-faded-lighter mt-8 pt-8 text-center">
            <p className="text-text-soft-400 text-sm font-medium">
              © {new Date().getFullYear()} Flowr. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
