"use client";
import * as React from "react";
import * as Button from "@/components/ui/button";
import * as Input from "@/components/ui/input";
import * as Label from "@/components/ui/label";
import * as Checkbox from "@/components/ui/checkbox";
import * as Select from "@/components/ui/select";
import {
  RiArrowRightLine,
  RiArrowLeftLine,
  RiBuildingLine,
  RiTeamLine,
  RiUserLine,
  RiSettingsLine,
  RiCheckLine,
  RiAddLine,
} from "@remixicon/react";
import { useRouter } from "next/navigation";

type Step = 1 | 2 | 3 | 4;

interface Department {
  name: string;
  employeeCount: number;
  enabled: boolean;
}

const industries = [
  { value: "saas", label: "B2B SaaS" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "healthcare", label: "Healthcare" },
  { value: "fintech", label: "Fintech" },
  { value: "professional-services", label: "Professional Services" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "other", label: "Other" },
];

const companySizes = [
  { value: "1-10", label: "1-10 employees" },
  { value: "10-50", label: "10-50 employees" },
  { value: "50-200", label: "50-200 employees" },
  { value: "200-500", label: "200-500 employees" },
  { value: "500+", label: "500+ employees" },
];

const defaultDepartments = [
  "Sales",
  "Marketing",
  "Customer Support",
  "Engineering",
  "Product",
  "HR",
  "Finance",
  "Operations",
];

export default function Onboarding2Page() {
  const router = useRouter();
  const [step, setStep] = React.useState<Step>(1);
  const [companyWebsite, setCompanyWebsite] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [industry, setIndustry] = React.useState("");
  const [companySize, setCompanySize] = React.useState("");
  const [departments, setDepartments] = React.useState<Department[]>(
    defaultDepartments.map((name) => ({ name, employeeCount: 0, enabled: false }))
  );
  const [userRole, setUserRole] = React.useState("");
  const [selectedDepartment, setSelectedDepartment] = React.useState("");
  const [specificRole, setSpecificRole] = React.useState("");
  const [customDepartment, setCustomDepartment] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const totalEmployees = departments
    .filter((d) => d.enabled)
    .reduce((sum, d) => sum + d.employeeCount, 0);
  const companySizeNum = companySize ? parseInt(companySize.split("-")[0] || companySize) : 0;
  const unassignedEmployees = companySizeNum > 0 ? companySizeNum - totalEmployees : 0;

  const toggleDepartment = (name: string) => {
    setDepartments((prev) =>
      prev.map((d) => (d.name === name ? { ...d, enabled: !d.enabled, employeeCount: d.enabled ? 0 : d.employeeCount } : d))
    );
  };

  const updateDepartmentCount = (name: string, count: number) => {
    setDepartments((prev) =>
      prev.map((d) => (d.name === name ? { ...d, employeeCount: count } : d))
    );
  };

  const addCustomDepartment = () => {
    if (customDepartment.trim()) {
      setDepartments((prev) => [...prev, { name: customDepartment.trim(), employeeCount: 0, enabled: true }]);
      setCustomDepartment("");
    }
  };

  const validateStep = (currentStep: Step): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!companyWebsite.trim()) {
        newErrors.companyWebsite = "Company website is required";
      } else if (!/^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\.[a-zA-Z]{2,}$/.test(companyWebsite.replace(/^https?:\/\//, ""))) {
        newErrors.companyWebsite = "Please enter a valid domain";
      }
      if (!companyName.trim()) {
        newErrors.companyName = "Company name is required";
      }
      if (!industry) {
        newErrors.industry = "Industry is required";
      }
      if (!companySize) {
        newErrors.companySize = "Company size is required";
      }
    } else if (currentStep === 2) {
      const enabledDepts = departments.filter((d) => d.enabled);
      if (enabledDepts.length === 0) {
        newErrors.departments = "Please select at least one department";
      }
    } else if (currentStep === 3) {
      if (!userRole) {
        newErrors.userRole = "Please select your role";
      }
      if ((userRole === "department-head" || userRole === "individual") && !selectedDepartment) {
        newErrors.selectedDepartment = "Please select a department";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 4) {
        setStep((s) => (s + 1) as Step);
      } else {
        // Submit
        router.push("/dashboard2");
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as Step);
    }
  };

  return (
    <div className="flex w-full flex-col items-center md:w-[540px] lg:w-[600px]">
      <div className="flex w-full flex-col items-center px-5 lg:px-0">
        {/* Header */}
        <div className="mb-6 flex w-full items-center justify-between">
          <div className="text-text-strong-950 text-lg font-semibold">Flowr</div>
          <div className="text-text-soft-400 text-sm font-medium">
            Step {step} of 4
          </div>
        </div>

        {/* Step 1: Company Information */}
        {step === 1 && (
          <div className="w-full">
            <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-6 text-2xl font-semibold">
              Tell us about your company
            </h1>

            <div className="md:shadow-complex border-faded-lighter mb-6 flex w-full flex-col gap-4 rounded-3xl border-t border-r border-l p-6 shadow-none md:border-t-0 md:border-r-0 md:border-l-0">
              <div className="group flex flex-col gap-1">
                <Label.Root htmlFor="website">
                  Company Website
                  <Label.Asterisk />
                </Label.Root>
                <Input.Root>
                  <Input.Wrapper>
                    <Input.Input
                      id="website"
                      type="text"
                      placeholder="acme.com"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                    />
                  </Input.Wrapper>
                </Input.Root>
                {errors.companyWebsite && (
                  <p className="text-red-500 text-xs">{errors.companyWebsite}</p>
                )}
                <p className="text-text-soft-400 text-xs font-medium">
                  We'll use this to enrich company data
                </p>
              </div>

              <div className="group flex flex-col gap-1">
                <Label.Root htmlFor="companyName">
                  Company Name
                  <Label.Asterisk />
                </Label.Root>
                <Input.Root>
                  <Input.Wrapper>
                    <Input.Input
                      id="companyName"
                      type="text"
                      placeholder="Acme Corporation"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </Input.Wrapper>
                </Input.Root>
                {errors.companyName && (
                  <p className="text-red-500 text-xs">{errors.companyName}</p>
                )}
              </div>

              <div className="group flex flex-col gap-1">
                <Label.Root htmlFor="industry">
                  Industry
                  <Label.Asterisk />
                </Label.Root>
                <div suppressHydrationWarning>
                  <Select.Root
                    value={industry}
                    onValueChange={setIndustry}
                  >
                    <Select.Trigger id="industry" placeholder="Select industry">
                    <Select.Value />
                  </Select.Trigger>
                  <Select.Content>
                    {industries.map((ind) => (
                      <Select.Item key={ind.value} value={ind.value}>
                        {ind.label}
                      </Select.Item>
                    ))}
                  </Select.Content>
                  </Select.Root>
                </div>
                {errors.industry && (
                  <p className="text-red-500 text-xs">{errors.industry}</p>
                )}
              </div>

              <div className="group flex flex-col gap-1">
                <Label.Root htmlFor="companySize">
                  Company Size
                  <Label.Asterisk />
                </Label.Root>
                <div suppressHydrationWarning>
                  <Select.Root
                    value={companySize}
                    onValueChange={setCompanySize}
                  >
                    <Select.Trigger id="companySize" placeholder="Select company size">
                    <Select.Value />
                  </Select.Trigger>
                  <Select.Content>
                    {companySizes.map((size) => (
                      <Select.Item key={size.value} value={size.value}>
                        {size.label}
                      </Select.Item>
                    ))}
                  </Select.Content>
                  </Select.Root>
                </div>
                {errors.companySize && (
                  <p className="text-red-500 text-xs">{errors.companySize}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Department Structure */}
        {step === 2 && (
          <div className="w-full">
            <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-2 text-2xl font-semibold">
              Which departments do you have?
            </h1>
            <p className="text-text-soft-400 tracking-spacing-tiny-2 mb-6 text-sm font-medium">
              Select all that apply
            </p>

            <div className="md:shadow-complex border-faded-lighter mb-6 flex w-full flex-col gap-3 rounded-3xl border-t border-r border-l p-6 shadow-none md:border-t-0 md:border-r-0 md:border-l-0">
              {/* Department Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {departments.map((dept) => (
                  <div
                    key={dept.name}
                    className={`border-faded-lighter cursor-pointer rounded-xl border p-4 transition-all ${
                      dept.enabled
                        ? "border-green-600 bg-green-50"
                        : "hover:bg-bg-weak-50 hover:border-faded-base"
                    }`}
                    onClick={() => toggleDepartment(dept.name)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <Checkbox.Root
                          checked={dept.enabled}
                          onCheckedChange={() => toggleDepartment(dept.name)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div className="flex-1 min-w-0">
                          <Label.Root className="text-text-strong-950 text-sm font-semibold cursor-pointer">
                            {dept.name}
                          </Label.Root>
                        </div>
                      </div>
                    </div>
                    {dept.enabled && (
                      <div className="mt-3 flex items-center gap-2">
                        <Input.Root className="w-24">
                          <Input.Wrapper>
                            <Input.Input
                              type="number"
                              min="0"
                              placeholder="0"
                              value={dept.employeeCount || ""}
                              onChange={(e) => {
                                e.stopPropagation();
                                updateDepartmentCount(dept.name, parseInt(e.target.value) || 0);
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </Input.Wrapper>
                        </Input.Root>
                        <span className="text-text-soft-400 text-xs font-medium">employees</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Custom Department */}
              <div className="border-t border-faded-lighter mt-4 flex gap-2 pt-4">
                <Input.Root className="flex-1">
                  <Input.Wrapper>
                    <Input.Input
                      type="text"
                      placeholder="Custom department name"
                      value={customDepartment}
                      onChange={(e) => setCustomDepartment(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addCustomDepartment()}
                    />
                  </Input.Wrapper>
                </Input.Root>
                <Button.Root
                  variant="neutral"
                  mode="stroke"
                  size="small"
                  onClick={addCustomDepartment}
                  className="cursor-pointer"
                >
                  <Button.Icon as={RiAddLine} />
                  Add
                </Button.Root>
              </div>

              {errors.departments && (
                <p className="text-red-500 mt-2 text-xs">{errors.departments}</p>
              )}

              {/* Summary */}
              {companySize && (
                <div className="border-t border-faded-lighter mt-4 space-y-2 pt-4">
                  <p className="text-text-strong-950 text-sm font-medium">
                    Total: {totalEmployees} employees (you said {companySizeNum} total)
                  </p>
                  {unassignedEmployees !== 0 && (
                    <div className="bg-orange-50 border-orange-200 rounded-lg border p-3">
                      <p className="text-orange-600 text-xs font-medium">
                        ⚠️ {Math.abs(unassignedEmployees)} employees {unassignedEmployees > 0 ? "unassigned" : "over-assigned"}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Your Role */}
        {step === 3 && (
          <div className="w-full">
            <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-6 text-2xl font-semibold">
              What's your role at {companyName || "your company"}?
            </h1>

            <div className="md:shadow-complex border-faded-lighter mb-6 flex w-full flex-col gap-3 rounded-3xl border-t border-r border-l p-6 shadow-none md:border-t-0 md:border-r-0 md:border-l-0">
              {[
                {
                  value: "ceo",
                  label: "CEO / Founder",
                  description: "I want company-wide visibility",
                },
                {
                  value: "coo",
                  label: "COO / Operations Leader",
                  description: "I manage operational efficiency",
                },
                {
                  value: "cfo",
                  label: "CFO / Finance Leader",
                  description: "I track ROI and cost efficiency",
                },
                {
                  value: "department-head",
                  label: "Department Head",
                  description: "Which department?",
                  needsDepartment: true,
                },
                {
                  value: "individual",
                  label: "Individual Contributor",
                  description: "Which department?",
                  needsDepartment: true,
                  needsRole: true,
                },
              ].map((role) => (
                <div
                  key={role.value}
                  className={`border-faded-lighter cursor-pointer rounded-xl border p-4 transition-colors ${
                    userRole === role.value
                      ? "border-green-600 bg-green-50"
                      : "hover:bg-bg-weak-50"
                  }`}
                  onClick={() => setUserRole(role.value)}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 size-4 shrink-0 rounded-full border-2 ${
                        userRole === role.value
                          ? "border-green-600 bg-green-600"
                          : "border-text-soft-400"
                      }`}
                    >
                      {userRole === role.value && (
                        <div className="flex h-full items-center justify-center">
                          <div className="size-2 rounded-full bg-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-text-strong-950 mb-1 text-sm font-semibold">
                        {role.label}
                      </div>
                      <div className="text-text-soft-400 text-xs font-medium">
                        {role.description}
                      </div>
                      {userRole === role.value && role.needsDepartment && (
                        <div className="mt-3" suppressHydrationWarning>
                          <Select.Root
                            value={selectedDepartment}
                            onValueChange={setSelectedDepartment}
                          >
                            <Select.Trigger placeholder="Select department" className="w-full">
                              <Select.Value />
                            </Select.Trigger>
                            <Select.Content>
                              {departments
                                .filter((d) => d.enabled)
                                .map((d) => (
                                  <Select.Item key={d.name} value={d.name}>
                                    {d.name}
                                  </Select.Item>
                                ))}
                            </Select.Content>
                          </Select.Root>
                          {errors.selectedDepartment && (
                            <p className="text-red-500 mt-1 text-xs">{errors.selectedDepartment}</p>
                          )}
                        </div>
                      )}
                      {userRole === role.value && role.needsRole && (
                        <div className="mt-3">
                          <Input.Root>
                            <Input.Wrapper>
                              <Input.Input
                                type="text"
                                placeholder="What's your role?"
                                value={specificRole}
                                onChange={(e) => setSpecificRole(e.target.value)}
                              />
                            </Input.Wrapper>
                          </Input.Root>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {errors.userRole && (
                <p className="text-red-500 text-xs">{errors.userRole}</p>
              )}
            </div>
          </div>
        )}

        {/* Step 4: Connect Tools */}
        {step === 4 && (
          <div className="w-full">
            <h1 className="text-text-strong-950 tracking-spacing-tiny-1 mb-2 text-2xl font-semibold">
              Connect your tools
            </h1>
            <p className="text-text-soft-400 tracking-spacing-tiny-2 mb-6 text-sm font-medium">
              We'll analyze your automation coverage
            </p>

            <div className="md:shadow-complex border-faded-lighter mb-6 flex w-full flex-col gap-4 rounded-3xl border-t border-r border-l p-6 shadow-none md:border-t-0 md:border-r-0 md:border-l-0">
              <div className="bg-blue-50 border-blue-200 rounded-lg border p-4">
                <div className="text-text-strong-950 mb-1 flex items-center gap-2 text-sm font-semibold">
                  <RiCheckLine className="size-4 text-blue-600" />
                  Privacy-first
                </div>
                <p className="text-text-soft-400 text-xs font-medium">
                  We only read metadata, never email content, messages, or sensitive data.
                </p>
              </div>

              <div>
                <h3 className="text-text-strong-950 mb-3 text-sm font-semibold">
                  AUTOMATION TOOLS (Recommended)
                </h3>
                <p className="text-text-soft-400 mb-4 text-xs font-medium">
                  We'll detect your existing automations
                </p>
                <div className="space-y-3">
                  {["Zapier", "Make (Integromat)", "n8n"].map((tool) => (
                    <div
                      key={tool}
                      className="border-faded-lighter flex items-center justify-between rounded-xl border p-4"
                    >
                      <div>
                        <div className="text-text-strong-950 mb-1 text-sm font-semibold">
                          ⚡ {tool}
                        </div>
                        <div className="text-text-soft-400 text-xs font-medium">
                          {tool === "Zapier" && "Discover and monitor your Zaps"}
                          {tool === "Make (Integromat)" && "Discover and monitor your scenarios"}
                          {tool === "n8n" && "Monitor your workflows"}
                        </div>
                      </div>
                      <Button.Root
                        variant="neutral"
                        mode="stroke"
                        size="small"
                        className="cursor-pointer"
                      >
                        Connect →
                      </Button.Root>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-faded-lighter pt-4">
                <h3 className="text-text-strong-950 mb-3 text-sm font-semibold">
                  WORK TOOLS (Optional - for deeper analysis)
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Gmail", desc: "Analyze email patterns (metadata only)" },
                    { name: "Salesforce", desc: "Analyze CRM activity" },
                  ].map((tool) => (
                    <div
                      key={tool.name}
                      className="border-faded-lighter flex items-center justify-between rounded-xl border p-4"
                    >
                      <div>
                        <div className="text-text-strong-950 mb-1 text-sm font-semibold">
                          {tool.name === "Gmail" ? "📧" : "💼"} {tool.name}
                        </div>
                        <div className="text-text-soft-400 text-xs font-medium">{tool.desc}</div>
                      </div>
                      <Button.Root
                        variant="neutral"
                        mode="stroke"
                        size="small"
                        className="cursor-pointer"
                      >
                        Connect →
                      </Button.Root>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex w-full items-center justify-between">
          <Button.Root
            variant="neutral"
            mode="stroke"
            size="small"
            onClick={handleBack}
            disabled={step === 1}
            className="cursor-pointer disabled:opacity-50"
          >
            <Button.Icon as={RiArrowLeftLine} />
            Back
          </Button.Root>
          <Button.Root
            variant="neutral"
            mode="filled"
            size="small"
            onClick={handleNext}
            className="tracking-spacing-tiny-2 focus:shadow-button-green-focus cursor-pointer bg-green-600 text-sm font-medium text-white hover:bg-green-500"
          >
            {step === 4 ? "Finish Setup" : "Continue"}
            {step !== 4 && <Button.Icon as={RiArrowRightLine} />}
          </Button.Root>
        </div>
      </div>
    </div>
  );
}
