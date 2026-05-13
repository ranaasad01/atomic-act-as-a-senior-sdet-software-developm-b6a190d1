"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal, Circle } from 'lucide-react';

interface TerminalLine {
  id: number;
  text: string;
  type: "command" | "pass" | "fail" | "info" | "summary" | "blank";
}

const TERMINAL_SCRIPT: TerminalLine[] = [
  { id: 0, text: "$ npx playwright test smoke-test-suite.spec.ts --reporter=list", type: "command" },
  { id: 1, text: "", type: "blank" },
  { id: 2, text: "Running 18 tests using 4 workers", type: "info" },
  { id: 3, text: "", type: "blank" },
  { id: 4, text: "  ✓  [chromium] › auth.spec.ts › Authentication Flow (452ms)", type: "pass" },
  { id: 5, text: "  ✓  [chromium] › auth.spec.ts › Session Persistence (318ms)", type: "pass" },
  { id: 6, text: "  ✓  [chromium] › auth.spec.ts › Token Refresh Cycle (201ms)", type: "pass" },
  { id: 7, text: "  ✓  [firefox] › payment.spec.ts › Payment Gateway Mock (890ms)", type: "pass" },
  { id: 8, text: "  ✓  [firefox] › payment.spec.ts › Stripe Webhook Handler (743ms)", type: "pass" },
  { id: 9, text: "  ✓  [webkit] › checkout.spec.ts › Cart Persistence (512ms)", type: "pass" },
  { id: 10, text: "  ✓  [webkit] › checkout.spec.ts › Promo Code Validation (388ms)", type: "pass" },
  { id: 11, text: "  ✓  [chromium] › api.spec.ts › REST Contract Validation (124ms)", type: "pass" },
  { id: 12, text: "  ✓  [chromium] › api.spec.ts › GraphQL Schema Integrity (209ms)", type: "pass" },
  { id: 13, text: "  ✓  [firefox] › perf.spec.ts › LCP < 2.5s Threshold (1,102ms)", type: "pass" },
  { id: 14, text: "  ✓  [chromium] › security.spec.ts › CSRF Token Validation (88ms)", type: "pass" },
  { id: 15, text: "  ✓  [chromium] › security.spec.ts › XSS Injection Guard (95ms)", type: "pass" },
  { id: 16, text: "  ✓  [webkit] › regression.spec.ts › Order History Pagination (667ms)", type: "pass" },
  { id: 17, text: "  ✓  [firefox] › regression.spec.ts › Search Relevance Score (441ms)", type: "pass" },
  { id: 18, text: "  ✓  [chromium] › regression.spec.ts › Notification Dispatch (302ms)", type: "pass" },
  { id: 19, text: "  ✓  [webkit] › regression.spec.ts › Data Export CSV (1,240ms)", type: "pass" },
  { id: 20, text: "  ✓  [chromium] › smoke.spec.ts › Health Check Endpoint (45ms)", type: "pass" },
  { id: 21, text: "  ✓  [firefox] › smoke.spec.ts › DB Connection Pool (67ms)", type: "pass" },
  { id: 22, text: "", type: "blank" },
  { id: 23, text: "  18 passed (14.2s)", type: "summary" },
  { id: 24, text: "", type: "blank" },
  { id: 25, text: "Running: full-regression-suite.spec.ts (124 tests)...", type: "info" },
  { id: 26, text: "  ✓  142 passed, 0 failed — Suite complete.", type: "summary" },
  { id: 27, text: "", type: "blank" },
  { id: 28, text: "$ echo 'Quality gate: PASSED ✓'", type: "command" },
  { id: 29, text: "Quality gate: PASSED ✓", type: "summary" },
];

function lineColor(type: TerminalLine["type"]): string {
  if (type === "pass") return "text-[#10b981]";
  if (type === "fail") return "text-red-400";
  if (type === "command") return "text-[#f59e0b]";
  if (type === "summary") return "text-[#10b981] font-semibold";
  if (type === "info") return "text-[#94a3b8]";
  return "text-transparent select-none";
}

export default function LiveTerminal() {
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [done, setDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runTerminal = () => {
    setVisibleLines([]);
    setDone(false);
    setIsRunning(true);
    let idx = 0;

    const addLine = () => {
      if (idx >= TERMINAL_SCRIPT.length) {
        setIsRunning(false);
        setDone(true);
        return;
      }
      setVisibleLines((prev) => [...prev, TERMINAL_SCRIPT[idx]]);
      idx++;
      const delay = TERMINAL_SCRIPT[idx - 1].type === "blank" ? 80 : TERMINAL_SCRIPT[idx - 1].type === "command" ? 400 : 180;
      timerRef.current = setTimeout(addLine, delay);
    };

    timerRef.current = setTimeout(addLine, 300);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isRunning && !done) {
          runTerminal();
        }
      },
      { threshold: 0.3 }
    );
    const el = document.getElementById("terminal");
    if (el) observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleLines]);

  return (
    <section id="terminal" className="py-20 bg-[#0a1120] relative">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="section-label mb-3">// LIVE EXECUTION</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-3">
            Test Suite Execution Log
          </h2>
          <p className="text-[#64748b] font-mono text-sm max-w-xl">
            Real-time output from a Playwright smoke + regression run. Every line is a quality checkpoint.
          </p>
        </div>

        {/* Terminal window */}
        <div className="bg-[#0d1117] border border-[#334155] rounded-xl overflow-hidden shadow-2xl glow-green">
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-[#334155]">
            <div className="flex items-center gap-2">
              <Circle className="w-3 h-3 text-red-500 fill-red-500" aria-hidden="true" />
              <Circle className="w-3 h-3 text-[#f59e0b] fill-[#f59e0b]" aria-hidden="true" />
              <Circle className="w-3 h-3 text-[#10b981] fill-[#10b981]" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#10b981]" aria-hidden="true" />
              <span className="font-mono text-xs text-[#64748b]">
                smoke-test-suite.spec.ts — playwright
              </span>
            </div>
            <button
              onClick={() => {
                if (timerRef.current) clearTimeout(timerRef.current);
                runTerminal();
              }}
              className="font-mono text-xs text-[#64748b] hover:text-[#10b981] transition-colors border border-[#334155] hover:border-[#10b981] px-2 py-0.5 rounded"
              aria-label="Re-run terminal simulation"
            >
              ↺ re-run
            </button>
          </div>

          {/* Terminal body */}
          <div
            className="p-4 sm:p-6 h-80 sm:h-96 overflow-y-auto font-mono text-xs sm:text-sm leading-relaxed"
            role="log"
            aria-live="polite"
            aria-label="Terminal output"
          >
            {visibleLines.map((line) => (
              <div
                key={line.id}
                className={"terminal-line " + lineColor(line.type)}
              >
                {line.text || "\u00A0"}
              </div>
            ))}
            {isRunning && (
              <div className="text-[#10b981] cursor-blink">&nbsp;</div>
            )}
            {done && (
              <div className="mt-2 text-[#10b981] cursor-blink">
                <span className="text-[#f59e0b]">$</span> _
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Status bar */}
          <div className="px-4 py-2 bg-[#161b22] border-t border-[#334155] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10b981] status-dot" aria-hidden="true" />
                <span className="font-mono text-xs text-[#64748b]">
                  {isRunning ? "RUNNING" : done ? "COMPLETE" : "READY"}
                </span>
              </span>
              <span className="font-mono text-xs text-[#334155]">|</span>
              <span className="font-mono text-xs text-[#64748b]">
                {visibleLines.filter((l) => l.type === "pass").length} passed
              </span>
            </div>
            <span className="font-mono text-xs text-[#334155]">
              playwright v1.44 · node v20.11
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
