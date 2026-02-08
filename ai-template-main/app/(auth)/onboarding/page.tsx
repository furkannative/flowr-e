"use client";
import * as React from "react";
import * as Button from "@/components/ui/button";
import * as Input from "@/components/ui/input";
import * as Label from "@/components/ui/label";
import {
  RiUserLine,
  RiTeamLine,
  RiRobotLine,
  RiBuilding2Line,
  RiSettings3Line,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiCheckLine,
} from "@remixicon/react";
import { useRouter } from "next/navigation";

type Step = 1 | 2 | 3 | 4;

const aiPlatforms = [
  { id: "openai", label: "OpenAI", sublabel: "GPT, ChatGPT", color: "from-blue-200 to-blue-300" },
  { id: "anthropic", label: "Anthropic", sublabel: "Claude", color: "from-orange-200 to-orange-300" },
  { id: "google", label: "Google", sublabel: "Gemini, Bard", color: "from-red-200 to-red-300" },
  { id: "microsoft", label: "Microsoft", sublabel: "Copilot", color: "from-sky-200 to-sky-300" },
  { id: "other", label: "Other", sublabel: "AI platforms", color: "from-purple-200 to-purple-300" },
  { id: "none", label: "None", sublabel: "Not using any", color: "from-gray-200 to-gray-300" },
];

const departments = [
  { id: "sales", label: "Sales", color: "from-green-200 to-green-300" },
  { id: "marketing", label: "Marketing", color: "from-pink-200 to-pink-300" },
  { id: "customer-support", label: "Support", color: "from-blue-200 to-blue-300" },
  { id: "engineering", label: "Engineering", color: "from-purple-200 to-purple-300" },
  { id: "hr", label: "HR", color: "from-orange-200 to-orange-300" },
  { id: "operations", label: "Operations", color: "from-teal-200 to-teal-300" },
  { id: "finance", label: "Finance", color: "from-emerald-200 to-emerald-300" },
  { id: "other", label: "Other", color: "from-gray-200 to-gray-300" },
];

const automationTools = [
  { id: "zapier", label: "Zapier", color: "from-orange-200 to-orange-300" },
  { id: "make", label: "Make", sublabel: "Integromat", color: "from-blue-200 to-blue-300" },
  { id: "n8n", label: "n8n", color: "from-red-200 to-red-300" },
  { id: "custom", label: "Custom", sublabel: "Solutions", color: "from-purple-200 to-purple-300" },
  { id: "none", label: "None", color: "from-gray-200 to-gray-300" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = React.useState<Step>(1);
  const [name, setName] = React.useState("");
  const [companyName, setCompanyName] = React.useState("");
  const [employeeCount, setEmployeeCount] = React.useState("");
  const [selectedAiPlatforms, setSelectedAiPlatforms] = React.useState<string[]>([]);
  const [selectedDepartments, setSelectedDepartments] = React.useState<string[]>([]);
  const [selectedAutomationTools, setSelectedAutomationTools] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errors, setErrors] = React.useState({
    name: "",
    companyName: "",
    employeeCount: "",
    aiPlatforms: "",
    departments: "",
  });

  const toggleSelection = (
    id: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (id === "none") {
      setSelected(["none"]);
    } else {
      setSelected((prev) => {
        const newSelection = prev.includes(id)
          ? prev.filter((item) => item !== id)
          : [...prev.filter((item) => item !== "none"), id];
        return newSelection.length === 0 ? ["none"] : newSelection;
      });
    }
  };

  const validateStep = (currentStep: Step): boolean => {
    const newErrors = {
      name: "",
      companyName: "",
      employeeCount: "",
      aiPlatforms: "",
      departments: "",
    };
    let isValid = true;

    if (currentStep === 1) {
      if (!name.trim()) {
        newErrors.name = "Please enter your name";
        isValid = false;
      }
      if (!companyName.trim()) {
        newErrors.companyName = "Please enter company name";
        isValid = false;
      }
      if (!employeeCount.trim()) {
        newErrors.employeeCount = "Please enter employee count";
        isValid = false;
      } else if (isNaN(Number(employeeCount)) || Number(employeeCount) < 1) {
        newErrors.employeeCount = "Please enter a valid number";
        isValid = false;
      }
    } else if (currentStep === 2) {
      if (selectedAiPlatforms.length === 0) {
        newErrors.aiPlatforms = "Please select at least one option";
        isValid = false;
      }
    } else if (currentStep === 3) {
      if (selectedDepartments.length === 0) {
        newErrors.departments = "Please select at least one department";
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      if (step < 4) {
        setStep((s) => (s + 1) as Step);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as Step);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep(4)) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      localStorage.setItem("user_name", name);
      localStorage.setItem("company_name", companyName);
      localStorage.setItem("employee_count", employeeCount);
      localStorage.setItem("ai_platforms", JSON.stringify(selectedAiPlatforms));
      localStorage.setItem("departments", JSON.stringify(selectedDepartments));
      localStorage.setItem("automation_tools", JSON.stringify(selectedAutomationTools));
      setIsLoading(false);
      router.push("/dashboard");
    }, 1000);
  };

  const getStepIcon = () => {
    switch (step) {
      case 1:
        return RiUserLine;
      case 2:
        return RiRobotLine;
      case 3:
        return RiBuilding2Line;
      case 4:
        return RiSettings3Line;
    }
  };

  const getStepTitle = () => {
    switch (step) {
      case 1:
        return "Basic Information";
      case 2:
        return "AI Platforms";
      case 3:
        return "Departments";
      case 4:
        return "Automation Tools";
    }
  };

  const getStepDescription = () => {
    switch (step) {
      case 1:
        return "Tell us about yourself and your company";
      case 2:
        return "Which AI agent platforms does your company use?";
      case 3:
        return "Which departments exist in your company?";
      case 4:
        return "What automation tools are you currently using?";
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="group flex flex-col gap-1">
              <Label.Root htmlFor="name">
                Your Name
                <Label.Asterisk />
              </Label.Root>

              <Input.Root hasError={!!errors.name}>
                <Input.Wrapper>
                  <Input.Icon as={RiUserLine} />
                  <Input.Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors({ ...errors, name: "" });
                    }}
                    disabled={isLoading}
                  />
                </Input.Wrapper>
              </Input.Root>
              {errors.name && (
                <p className="text-error-base mt-1 text-xs">{errors.name}</p>
              )}
            </div>

            <div className="group flex flex-col gap-1">
              <Label.Root htmlFor="companyName">
                Company Name
                <Label.Asterisk />
              </Label.Root>

              <Input.Root hasError={!!errors.companyName}>
                <Input.Wrapper>
                  <Input.Icon as={RiBuilding2Line} />
                  <Input.Input
                    id="companyName"
                    type="text"
                    placeholder="Acme Corporation"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      setErrors({ ...errors, companyName: "" });
                    }}
                    disabled={isLoading}
                  />
                </Input.Wrapper>
              </Input.Root>
              {errors.companyName && (
                <p className="text-error-base mt-1 text-xs">{errors.companyName}</p>
              )}
            </div>

            <div className="group flex flex-col gap-1">
              <Label.Root htmlFor="employeeCount">
                Company Size
                <Label.Asterisk />
              </Label.Root>

              <Input.Root hasError={!!errors.employeeCount}>
                <Input.Wrapper>
                  <Input.Icon as={RiTeamLine} />
                  <Input.Input
                    id="employeeCount"
                    type="number"
                    placeholder="e.g. 50"
                    value={employeeCount}
                    onChange={(e) => {
                      setEmployeeCount(e.target.value);
                      setErrors({ ...errors, employeeCount: "" });
                    }}
                    disabled={isLoading}
                    min="1"
                  />
                </Input.Wrapper>
              </Input.Root>
              {errors.employeeCount && (
                <p className="text-error-base mt-1 text-xs">
                  {errors.employeeCount}
                </p>
              )}
              <p className="text-text-soft-400 mt-1 text-xs">
                Total number of employees in your company
              </p>
            </div>
          </>
        );

      case 2:
        return (
          <div className="group flex flex-col gap-1">
            <Label.Root>
              Which AI agent platforms do you use?
              <Label.Asterisk />
            </Label.Root>

            <div className="mt-1 grid grid-cols-2 gap-3">
              {aiPlatforms.map((platform) => {
                const isSelected = selectedAiPlatforms.includes(platform.id);
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() =>
                      toggleSelection(
                        platform.id,
                        selectedAiPlatforms,
                        setSelectedAiPlatforms
                      )
                    }
                    disabled={isLoading}
                    className={`
                      group relative flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all duration-200
                      ${
                        isSelected
                          ? `border-green-500 bg-gradient-to-br ${platform.color} shadow-sm`
                          : "border-faded-lighter bg-bg-white-0 hover:border-faded-base"
                      }
                    `}
                  >
                    <div
                      className={`
                        mb-2 text-base font-semibold
                        ${isSelected ? "text-text-strong-950" : "text-text-strong-950"}
                      `}
                    >
                      {platform.label}
                    </div>
                    {platform.sublabel && (
                      <div
                        className={`
                          text-xs
                          ${isSelected ? "text-text-sub-600" : "text-text-soft-400"}
                        `}
                      >
                        {platform.sublabel}
                      </div>
                    )}
                    {isSelected && (
                      <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600">
                        <RiCheckLine className="size-3 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            {errors.aiPlatforms && (
              <p className="text-error-base mt-1 text-xs">{errors.aiPlatforms}</p>
            )}
          </div>
        );

      case 3:
        return (
          <div className="group flex flex-col gap-1">
            <Label.Root>
              Which departments do you have?
              <Label.Asterisk />
            </Label.Root>

            <div className="mt-1 grid grid-cols-2 gap-3">
              {departments.map((dept) => {
                const isSelected = selectedDepartments.includes(dept.id);
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() =>
                      toggleSelection(
                        dept.id,
                        selectedDepartments,
                        setSelectedDepartments
                      )
                    }
                    disabled={isLoading}
                    className={`
                      group relative flex flex-col items-center justify-center rounded-xl border-2 p-4 text-center transition-all duration-200
                      ${
                        isSelected
                          ? `border-green-500 bg-gradient-to-br ${dept.color} shadow-sm`
                          : "border-faded-lighter bg-bg-white-0 hover:border-faded-base"
                      }
                    `}
                  >
                    <div
                      className={`
                        text-base font-semibold
                        ${isSelected ? "text-text-strong-950" : "text-text-strong-950"}
                      `}
                    >
                      {dept.label}
                    </div>
                    {isSelected && (
                      <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600">
                        <RiCheckLine className="size-3 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            {errors.departments && (
              <p className="text-error-base mt-1 text-xs">{errors.departments}</p>
            )}
          </div>
        );

      case 4:
        return (
          <div className="group flex flex-col gap-1">
            <Label.Root>
              What automation tools do you currently use?
            </Label.Root>

            <div className="mt-1 grid grid-cols-2 gap-3">
              {automationTools.map((tool) => {
                const isSelected = selectedAutomationTools.includes(tool.id);
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() =>
                      toggleSelection(
                        tool.id,
                        selectedAutomationTools,
                        setSelectedAutomationTools
                      )
                    }
                    disabled={isLoading}
                    className={`
                      group relative flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all duration-200
                      ${
                        isSelected
                          ? `border-green-500 bg-gradient-to-br ${tool.color} shadow-sm`
                          : "border-faded-lighter bg-bg-white-0 hover:border-faded-base"
                      }
                    `}
                  >
                    <div
                      className={`
                        mb-1 text-base font-semibold
                        ${isSelected ? "text-text-strong-950" : "text-text-strong-950"}
                      `}
                    >
                      {tool.label}
                    </div>
                    {tool.sublabel && (
                      <div
                        className={`
                          text-xs
                          ${isSelected ? "text-text-sub-600" : "text-text-soft-400"}
                        `}
                      >
                        {tool.sublabel}
                      </div>
                    )}
                    {isSelected && (
                      <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600">
                        <RiCheckLine className="size-3 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
    }
  };

  const StepIcon = getStepIcon();

  return (
    <div className="flex w-full flex-col items-center md:w-[540px] lg:w-[380px]">
      {/* Progress Bar */}
      <div className="mb-6 w-full px-5 lg:px-0">
        <div className="mb-2 flex items-center justify-between text-xs text-text-soft-400">
          <span>Step {step} of 4</span>
          <span>{Math.round((step / 4) * 100)}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-weak-50">
          <div
            className="h-full bg-green-600 transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex w-full flex-col items-center px-5 lg:px-0">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-neutral-100 p-3">
          <StepIcon className="size-8 text-green-600" />
        </div>
        <div className="text-text-strong-950 tracking-spacing-tiny-1 mb-1 text-lg/snug font-medium">
          {getStepTitle()}
        </div>
        <div className="text-text-soft-400 tracking-spacing-tiny-2 mb-6 text-sm font-medium">
          {getStepDescription()}
        </div>
      </div>

      <form
        onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}
        className="md:shadow-complex border-faded-lighter mb-6 flex w-full flex-col gap-3 rounded-3xl border-t border-r border-l p-6 shadow-none md:border-t-0 md:border-r-0 md:border-l-0"
      >
        {renderStepContent()}

        <div className="flex gap-3 pt-2">
          {step > 1 && (
            <Button.Root
              type="button"
              size="small"
              variant="neutral"
              mode="stroke"
              className="flex-1"
              onClick={handleBack}
              disabled={isLoading}
            >
              <RiArrowLeftLine className="size-4" />
              Back
            </Button.Root>
          )}
          <Button.Root
            size="small"
            variant="neutral"
            mode="filled"
            type="submit"
            className={`tracking-spacing-tiny-2 focus:shadow-button-green-focus flex-1 cursor-pointer bg-green-600 text-sm font-medium text-white hover:bg-green-500 disabled:opacity-50 ${
              step === 1 ? "w-full" : ""
            }`}
            disabled={isLoading}
          >
            {step === 4 ? (
              isLoading ? "Saving..." : "Get Started"
            ) : (
              <>
                Next
                <RiArrowRightLine className="size-4" />
              </>
            )}
          </Button.Root>
        </div>
      </form>
    </div>
  );
}
