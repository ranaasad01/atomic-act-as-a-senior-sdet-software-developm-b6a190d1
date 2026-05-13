"use client";

import { useEffect, useState } from "react";
import { Check, Gauge, Shield, Activity, FileCode } from 'lucide-react';

interface StepDef {
  id: number;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  duration: string;
}

const STEPS: StepDef[] = [
  {
    id: 0,
    label: "Build",
    sublabel: "Compile & Lint",
    icon: <FileCode className="w-5 h-5" aria-hidden="true" />,
    duration: "1m 12s",
  },
  {
    id: 1,
    label: "Unit Tests",
    sublabel: "Jest / Vitest",
    icon: <Check className="w-5 h-5" aria-hidden="true" />,
    duration: "2m 34s",
  },
  {
    id: 2,
    label: "Contract Tests",
    sublabel: "Pact / OpenAPI",
    icon: <Shield className="w-5 h-5" aria-hidden="true" />,
    duration: "1m 48s",
  },
  {
    id: 3,
    label: "E2E Suite",
    sublabel: "Playwright / Cypress",
    icon: <Activity className="w-5 h-5" aria-hidden="true" />,
    duration: "8m 22s",
  },
  {
    id: 4,
    label: "Performance Gate",
    sublabel: "k6 / Artillery",
    icon: <Gauge className="w-5 h-5" aria-hidden="true" />,
    duration: "3m 05s",
  },
];

type StepStatus = "passed" | "running" | "pending";

function circleClass(status: StepStatus): string {
  if (status === "passed") {
    return "w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-500 bg-[#065f46] border-[#10b981] text-[#10b981]";
  }
  if (status === "running") {
    return "w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-500 bg-[#78350f] border-[#f59e0b] text-[#f59e0b] animate-pulse";
  }
  return "w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-500 bg-[#0f172a] border-[#334155] text-[#475569]";
}

function mobileCircleClass(status: StepStatus): string {
  if (status === "passed") {
    return "w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-500 bg-[#065f46] border-[#10b981] text-[#10b981]";
  }
  if (status === "running") {
    return "w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-500 bg-[#78350f] border-[#f59e0b] text-[#f59e0b] animate-pulse";
  }
  return "w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-500 bg-[#0f172a] border-[#334155] text-[#475569]";
}

function labelClass(status: StepStatus): string {
  if (status === "passed") return "font-mono text-sm font-semibold text-[#10b981]";
  if (status === "running") return "font-mono text-sm font-semibold text-[#f59e0b]";
  return "font-mono text-sm font-semibold text-[#475569]";
}

function durationClass(status: StepStatus): string {
  if (status === "passed") return "font-mono text-xs mt-1 text-[#10b981]";
  return "font-mono text-xs mt-1 text-[#f59e0b]";
}

function connectorClass(status: StepStatus): string {
  if (status === "passed") return "w-0.5 flex-1 min-h-8 my-1 transition-colors duration-500 bg-[#10b981]";
  return "w-0.5 flex-1 min-h-8 my-1 transition-colors duration-500 bg-[#334155]";
}

export default function PipelineStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        const next = (prev + 1) % STEPS.length;
        if (next === 0) {
          setCompletedSteps([]);
        } else {
          setCompletedSteps((c) => [...c, prev]);
        }
        return next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getStatus = (id: number): StepStatus => {
    if (completedSteps.includes(id)) return "passed";
    if (id === activeStep) return "running";
    return "pending";
  };

  const progressPct =
    completedSteps.length === 0
      ? 0
      : Math.round((completedSteps.length / (STEPS.length - 1)) * 100);

  return (
    <section id="pipeline" className="py-20 bg-[#0f172a] relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="section-label mb-3">// AUTOMATION PIPELINE</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-3">
            CI/CD Quality Gate Architecture
          </h2>
          <p className="text-[#64748b] font-mono text-sm max-w-xl">
            Every commit traverses a multi-stage validation pipeline before reaching production. Zero exceptions.
          </p>
        </div>

        <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-6 sm:p-8 glow-green">
          {/* Desktop horizontal stepper */}
          <div className="hidden md:flex items-start justify-between relative">
            <div className="absolute top-8 left-8 right-8 h-0.5 bg-[#334155] z-0" aria-hidden="true" />
            <div
              className="absolute top-8 left-8 h-0.5 bg-[#10b981] z-0 transition-all duration-700"
              style={{ width: progressPct + "%" }}
              aria-hidden="true"
            />
            {STEPS.map((step) => {
              const status = getStatus(step.id);
              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center gap-3 flex-1">
                  <div className={circleClass(status)} aria-label={step.label + ": " + status}>
                    {status === "passed" ? (
                      <Check className="w-6 h-6" aria-hidden="true" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  <div className="text-center">
                    <div className={labelClass(status)}>{step.label}</div>
                    <div className="font-mono text-xs text-[#475569] mt-0.5">{step.sublabel}</div>
                    {status !== "pending" && (
                      <div className={durationClass(status)}>
                        {status === "passed" ? step.duration : "running..."}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile vertical stepper */}
          <div className="md:hidden space-y-0">
            {STEPS.map((step, idx) => {
              const status = getStatus(step.id);
              const isLast = idx === STEPS.length - 1;
              return (
                <div key={step.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={mobileCircleClass(status)}>
                      {status === "passed" ? (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <span className="scale-75">{step.icon}</span>
                      )}
                    </div>
                    {!isLast && (
                      <div className={connectorClass(status)} aria-hidden="true" />
                    )}
                  </div>
                  <div className="pb-6 pt-1">
                    <div className={labelClass(status)}>{step.label}</div>
                    <div className="font-mono text-xs text-[#475569]">{step.sublabel}</div>
                    {status !== "pending" && (
                      <div className={durationClass(status)}>
                        {status === "passed" ? step.duration : "running..."}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Metadata row */}
          <div className="mt-8 pt-6 border-t border-[#334155] grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Duration", value: "16m 61s", color: "#10b981" },
              { label: "Parallelism", value: "8 workers", color: "#f59e0b" },
              { label: "Pass Rate", value: "99.2%", color: "#10b981" },
              { label: "Flake Rate", value: "0.3%", color: "#f59e0b" },
            ].map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-mono text-lg font-bold" style={{ color: m.color }}>
                  {m.value}
                </div>
                <div className="font-mono text-xs text-[#475569]">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
