import { Shield, Gauge, Activity, ArrowRight } from 'lucide-react';

interface CaseStudy {
  id: string;
  metric: string;
  metricLabel: string;
  title: string;
  description: string;
  outcome: string;
  tags: string[];
  icon: React.ReactNode;
  accentColor: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "parallel-execution",
    metric: "70%",
    metricLabel: "Regression Time Reduction",
    title: "Parallel Execution Framework for Monorepo CI",
    description:
      "Architected a shard-based Playwright execution strategy across 8 parallel workers in GitHub Actions. Eliminated sequential test bottlenecks by implementing dynamic test splitting based on historical duration data. Integrated with Allure for real-time reporting.",
    outcome:
      "Regression suite dropped from 4.5 hours to 22 minutes. Enabled 3x more frequent release cycles with zero quality degradation.",
    tags: ["Playwright", "GitHub Actions", "Sharding", "Allure", "TypeScript"],
    icon: <Activity className="w-6 h-6" aria-hidden="true" />,
    accentColor: "#10b981",
  },
  {
    id: "shift-left-security",
    metric: "100%",
    metricLabel: "Pre-Merge Security Coverage",
    title: "Shift-Left Security Scans in GitLab CI",
    description:
      "Embedded SAST, DAST, and dependency scanning directly into the merge request pipeline using GitLab's security templates and OWASP ZAP. Configured severity thresholds as hard quality gates — critical findings block merges automatically.",
    outcome:
      "Identified and remediated 14 high-severity vulnerabilities before production. Achieved SOC 2 Type II compliance readiness 6 weeks ahead of schedule.",
    tags: ["GitLab CI", "OWASP ZAP", "SAST", "DAST", "Trivy", "Security"],
    icon: <Shield className="w-6 h-6" aria-hidden="true" />,
    accentColor: "#f59e0b",
  },
  {
    id: "data-driven-framework",
    metric: "3,200+",
    metricLabel: "Test Scenarios Generated",
    title: "Custom Data-Driven Framework for Legacy Systems",
    description:
      "Built a YAML-driven test orchestration layer on top of Selenium WebDriver for a legacy Java ERP system with no API layer. The framework reads structured test data from YAML manifests, generates test permutations, and produces JUnit-compatible reports for Jenkins.",
    outcome:
      "Replaced 800+ manual regression scripts with a maintainable, data-driven suite. Onboarded 3 junior QAs to contribute tests without writing code.",
    tags: ["Selenium", "Java", "Jenkins", "YAML", "JUnit", "Data-Driven"],
    icon: <Gauge className="w-6 h-6" aria-hidden="true" />,
    accentColor: "#10b981",
  },
];

export default function CaseStudies() {
  return (
    <section id="projects" className="py-20 bg-[#0a1120] relative">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="section-label mb-3">// PROJECT CASE STUDIES</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-3">
            Reliability Engineering in Practice
          </h2>
          <p className="text-[#64748b] font-mono text-sm max-w-xl">
            Measurable outcomes. Engineering-first solutions. Every project is defined by the defects it prevented and the velocity it unlocked.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="bg-[#1e293b] border border-[#334155] rounded-xl overflow-hidden card-hover flex flex-col"
              style={{ borderTopColor: cs.accentColor, borderTopWidth: "3px" }}
            >
              {/* Card header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: cs.accentColor + "18",
                      color: cs.accentColor,
                    }}
                  >
                    {cs.icon}
                  </div>
                  <div className="text-right">
                    <div
                      className="font-mono text-3xl font-bold leading-none"
                      style={{ color: cs.accentColor }}
                    >
                      {cs.metric}
                    </div>
                    <div className="font-mono text-xs text-[#64748b] mt-0.5">
                      {cs.metricLabel}
                    </div>
                  </div>
                </div>

                <h3 className="text-[#f8fafc] font-semibold text-base leading-snug mb-3">
                  {cs.title}
                </h3>

                <p className="text-[#64748b] text-xs font-mono leading-relaxed mb-4">
                  {cs.description}
                </p>

                {/* Outcome box */}
                <div
                  className="rounded-lg p-3 mb-4"
                  style={{ backgroundColor: cs.accentColor + "0d", borderLeft: "2px solid " + cs.accentColor }}
                >
                  <p className="font-mono text-xs leading-relaxed" style={{ color: cs.accentColor }}>
                    <span className="font-bold">Outcome: </span>
                    {cs.outcome}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="px-6 pb-6 mt-auto">
                <div className="flex flex-wrap gap-1.5">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0f172a] border border-[#334155] text-[#64748b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-[#0f172a] font-mono text-sm px-6 py-3 rounded transition-colors font-semibold"
          >
            Discuss Your Quality Strategy
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
