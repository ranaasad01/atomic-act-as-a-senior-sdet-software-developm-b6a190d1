import { Activity, Shield, Gauge, Settings } from 'lucide-react';

interface Framework {
  name: string;
  badge?: string;
}

interface Category {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  frameworks: Framework[];
  accent: string;
}

const CATEGORIES: Category[] = [
  {
    id: "web",
    label: "Web E2E",
    icon: <Activity className="w-5 h-5" aria-hidden="true" />,
    description: "Browser automation & cross-platform end-to-end testing",
    accent: "#10b981",
    frameworks: [
      { name: "Playwright", badge: "Primary" },
      { name: "Cypress", badge: "Component" },
      { name: "Selenium", badge: "Legacy" },
      { name: "WebdriverIO" },
      { name: "Puppeteer" },
    ],
  },
  {
    id: "api",
    label: "API & Contract",
    icon: <Shield className="w-5 h-5" aria-hidden="true" />,
    description: "REST, GraphQL, and contract-level validation at the service boundary",
    accent: "#10b981",
    frameworks: [
      { name: "RestAssured", badge: "Java" },
      { name: "Supertest", badge: "Node" },
      { name: "Postman/Newman" },
      { name: "Pact" },
      { name: "Karate DSL" },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    icon: <Gauge className="w-5 h-5" aria-hidden="true" />,
    description: "Load, stress, and soak testing with SLA enforcement gates",
    accent: "#f59e0b",
    frameworks: [
      { name: "k6", badge: "Primary" },
      { name: "JMeter" },
      { name: "Artillery" },
      { name: "Gatling" },
      { name: "Locust" },
    ],
  },
  {
    id: "infra",
    label: "Infrastructure",
    icon: <Settings className="w-5 h-5" aria-hidden="true" />,
    description: "CI/CD orchestration, containerization, and pipeline reliability",
    accent: "#f59e0b",
    frameworks: [
      { name: "Docker", badge: "Containers" },
      { name: "GitHub Actions", badge: "CI/CD" },
      { name: "Jenkins" },
      { name: "GitLab CI" },
      { name: "Terraform" },
    ],
  },
];

export default function FrameworksGrid() {
  return (
    <section id="frameworks" className="py-20 bg-[#0f172a] relative">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="section-label mb-3">// TECHNICAL PROFICIENCY</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-3">
            Frameworks &amp; Toolchain
          </h2>
          <p className="text-[#64748b] font-mono text-sm max-w-xl">
            A battle-tested stack built for scalability, reliability, and zero-tolerance defect prevention.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#1e293b] border border-[#334155] rounded-xl p-6 card-hover"
              style={{ borderLeftColor: cat.accent, borderLeftWidth: "3px" }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: cat.accent + "18", color: cat.accent }}
                >
                  {cat.icon}
                </div>
                <div>
                  <div
                    className="font-mono text-xs font-semibold uppercase tracking-widest"
                    style={{ color: cat.accent }}
                  >
                    {cat.label}
                  </div>
                </div>
              </div>

              <p className="text-[#64748b] text-xs font-mono mb-5 leading-relaxed">
                {cat.description}
              </p>

              {/* Tool badges */}
              <div className="flex flex-wrap gap-2">
                {cat.frameworks.map((fw) => (
                  <span
                    key={fw.name}
                    className="inline-flex items-center gap-1.5 bg-[#0f172a] border border-[#334155] rounded px-2.5 py-1 font-mono text-xs text-[#94a3b8] hover:border-[#10b981] hover:text-[#10b981] transition-colors"
                  >
                    {fw.name}
                    {fw.badge && (
                      <span
                        className="text-[10px] px-1 rounded"
                        style={{
                          backgroundColor: cat.accent + "22",
                          color: cat.accent,
                        }}
                      >
                        {fw.badge}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency bar section */}
        <div className="mt-10 bg-[#1e293b] border border-[#334155] rounded-xl p-6">
          <p className="font-mono text-xs text-[#64748b] mb-5 uppercase tracking-widest">
            Core Competency Levels
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { skill: "E2E Test Architecture", pct: 97, color: "#10b981" },
              { skill: "CI/CD Pipeline Design", pct: 94, color: "#10b981" },
              { skill: "Performance Engineering", pct: 88, color: "#f59e0b" },
              { skill: "Security Test Integration", pct: 82, color: "#f59e0b" },
              { skill: "Contract Testing (Pact)", pct: 90, color: "#10b981" },
              { skill: "Observability & Alerting", pct: 85, color: "#f59e0b" },
            ].map((item) => (
              <div key={item.skill}>
                <div className="flex justify-between mb-1.5">
                  <span className="font-mono text-xs text-[#94a3b8]">{item.skill}</span>
                  <span className="font-mono text-xs" style={{ color: item.color }}>
                    {item.pct}%
                  </span>
                </div>
                <div className="h-1.5 bg-[#0f172a] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: item.pct + "%", backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
