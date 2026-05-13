import { Mail, Code2 as Github, Briefcase as Linkedin, Shield, Terminal } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-[#0f172a] relative border-t border-[#334155]">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-4">// OPEN TO OPPORTUNITIES</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f8fafc] mb-4">
            Let&apos;s Build Reliable Systems Together
          </h2>
          <p className="text-[#64748b] font-mono text-sm mb-10 leading-relaxed max-w-xl mx-auto">
            Available for senior SDET, Lead QA, and Quality Engineering roles. Focused on organizations that treat reliability as a first-class engineering concern.
          </p>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <a
              href="mailto:alex.morgan@example.com"
              className="flex flex-col items-center gap-3 bg-[#1e293b] border border-[#334155] rounded-xl p-5 hover:border-[#10b981] hover:bg-[#10b981]/5 transition-colors group"
            >
              <Mail className="w-6 h-6 text-[#10b981]" aria-hidden="true" />
              <div>
                <div className="font-mono text-xs text-[#94a3b8] group-hover:text-[#10b981] transition-colors">
                  Email
                </div>
                <div className="font-mono text-xs text-[#64748b] mt-0.5">
                  alex.morgan@example.com
                </div>
              </div>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 bg-[#1e293b] border border-[#334155] rounded-xl p-5 hover:border-[#10b981] hover:bg-[#10b981]/5 transition-colors group"
            >
              <Github className="w-6 h-6 text-[#10b981]" aria-hidden="true" />
              <div>
                <div className="font-mono text-xs text-[#94a3b8] group-hover:text-[#10b981] transition-colors">
                  GitHub
                </div>
                <div className="font-mono text-xs text-[#64748b] mt-0.5">
                  github.com/alex-sdet
                </div>
              </div>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 bg-[#1e293b] border border-[#334155] rounded-xl p-5 hover:border-[#10b981] hover:bg-[#10b981]/5 transition-colors group"
            >
              <Linkedin className="w-6 h-6 text-[#10b981]" aria-hidden="true" />
              <div>
                <div className="font-mono text-xs text-[#94a3b8] group-hover:text-[#10b981] transition-colors">
                  LinkedIn
                </div>
                <div className="font-mono text-xs text-[#64748b] mt-0.5">
                  linkedin.com/in/alex-morgan
                </div>
              </div>
            </a>
          </div>

          {/* Terminal CTA */}
          <div className="bg-[#0d1117] border border-[#334155] rounded-xl p-5 text-left font-mono text-sm">
            <div className="flex items-center gap-2 mb-3 text-[#64748b] text-xs">
              <Terminal className="w-3.5 h-3.5 text-[#10b981]" aria-hidden="true" />
              <span>quick-contact.sh</span>
            </div>
            <p className="text-[#f59e0b]">
              <span className="text-[#64748b]">$</span> send-message --to alex.morgan --subject &quot;Quality Engineering Role&quot;
            </p>
            <p className="text-[#10b981] mt-1">
              ✓ Message queued. Response SLA: 24h.
            </p>
            <p className="text-[#10b981] mt-0.5">
              ✓ Availability: Open to remote &amp; hybrid roles.
            </p>
            <p className="text-[#10b981] mt-0.5">
              ✓ Notice period: 2 weeks.
            </p>
            <p className="text-[#64748b] mt-2 cursor-blink">&nbsp;</p>
          </div>
        </div>
      </div>
    </section>
  );
}
