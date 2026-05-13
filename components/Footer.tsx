import { Shield, Code2 as Github, Briefcase as Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a1120] border-t border-[#334155] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: brand */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded border border-[#10b981] flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-xs text-[#f8fafc] font-semibold">
                Alex Morgan · SDET Lead
              </div>
              <div className="font-mono text-[10px] text-[#475569]">
                Built for Reliability, Not Aesthetics.
              </div>
            </div>
          </div>

          {/* Center: status */}
          <div className="flex items-center gap-2 bg-[#1e293b] border border-[#334155] rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] status-dot" aria-hidden="true" />
            <span className="font-mono text-[10px] text-[#10b981]">
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>

          {/* Right: links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#475569] hover:text-[#10b981] transition-colors"
              aria-label="GitHub profile"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#475569] hover:text-[#10b981] transition-colors"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:alex.morgan@example.com"
              className="text-[#475569] hover:text-[#10b981] transition-colors"
              aria-label="Send email"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#1e293b] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-mono text-[10px] text-[#334155]">
            © {year} Alex Morgan. Zero defects in production since deployment.
          </p>
          <p className="font-mono text-[10px] text-[#334155]">
            Next.js 14 · TypeScript · Tailwind CSS · Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
