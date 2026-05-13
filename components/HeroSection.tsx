"use client";

import { Shield, Gauge, ArrowRight, Activity } from 'lucide-react';

const stats = [
  { label: "Test Cases Automated", value: "12,400+" },
  { label: "CI/CD Pipelines Built", value: "38" },
  { label: "Avg. Regression Reduction", value: "70%" },
  { label: "Years in QA Engineering", value: "8+" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0f172a]"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 bg-grid opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Status badge */}
        <div className="flex items-center gap-2 mb-8">
          <div className="flex items-center gap-2 bg-[#1e293b] border border-[#334155] rounded-full px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[#10b981] status-dot" aria-hidden="true" />
            <span className="font-mono text-xs text-[#10b981]">
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
          <div className="flex items-center gap-2 bg-[#1e293b] border border-[#334155] rounded-full px-4 py-1.5">
            <Activity className="w-3 h-3 text-[#f59e0b]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#f59e0b]">
              PIPELINE: ACTIVE
            </span>
          </div>
        </div>

        {/* Main headline */}
        <div className="max-w-4xl">
          <p className="section-label mb-4">// LEAD AUTOMATION ENGINEER</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f8fafc] leading-tight mb-6">
            Alex Morgan
            <span className="block text-[#10b981] mt-1">
              Quality &amp; Reliability
            </span>
            <span className="block text-[#94a3b8] text-3xl sm:text-4xl lg:text-5xl font-semibold mt-1">
              Engineering Lead
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-[#94a3b8] max-w-2xl leading-relaxed mb-4 font-light">
            Specializing in{" "}
            <span className="text-[#f8fafc] font-medium">
              high-scale E2E frameworks
            </span>
            ,{" "}
            <span className="text-[#f8fafc] font-medium">
              CI/CD reliability engineering
            </span>
            , and{" "}
            <span className="text-[#f8fafc] font-medium">
              performance gatekeeping
            </span>{" "}
            across distributed systems.
          </p>

          <p className="text-sm text-[#64748b] font-mono mb-10">
            <span className="text-[#10b981]">$</span> Building quality gates
            that prevent production incidents before they happen.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#10b981] text-[#0f172a] font-semibold px-6 py-3 rounded hover:bg-[#34d399] transition-colors font-mono text-sm"
            >
              View Case Studies
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#terminal"
              className="inline-flex items-center gap-2 border border-[#334155] text-[#94a3b8] hover:text-[#10b981] hover:border-[#10b981] font-mono text-sm px-6 py-3 rounded transition-colors"
            >
              <span className="text-[#10b981]">$</span> run test-suite
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#1e293b] border border-[#334155] rounded-lg p-4 card-hover"
            >
              <div className="font-mono text-2xl font-bold text-[#10b981] mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-[#64748b] font-mono">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Icon row */}
        <div className="mt-10 flex items-center gap-6 text-[#475569]">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#10b981]" aria-hidden="true" />
            <span className="font-mono text-xs">Zero-Defect Mindset</span>
          </div>
          <div className="w-px h-4 bg-[#334155]" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-[#f59e0b]" aria-hidden="true" />
            <span className="font-mono text-xs">Performance Gatekeeping</span>
          </div>
          <div className="w-px h-4 bg-[#334155]" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#10b981]" aria-hidden="true" />
            <span className="font-mono text-xs">Shift-Left Strategy</span>
          </div>
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent" aria-hidden="true" />
    </section>
  );
}
