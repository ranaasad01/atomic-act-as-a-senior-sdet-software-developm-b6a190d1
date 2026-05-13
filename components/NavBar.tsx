"use client";

import { useState, useEffect } from "react";
import { Shield, Menu, X } from 'lucide-react';

const navLinks = [
  { label: "Pipeline", href: "#pipeline" },
  { label: "Frameworks", href: "#frameworks" },
  { label: "Terminal", href: "#terminal" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-[#0f172a]/95 backdrop-blur-md border-b border-[#334155]" : "bg-transparent",
      ].join(" ")}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 group" aria-label="Home">
            <div className="w-8 h-8 rounded border border-[#10b981] flex items-center justify-center group-hover:bg-[#10b981]/10 transition-colors">
              <Shield className="w-4 h-4 text-[#10b981]" aria-hidden="true" />
            </div>
            <span className="font-mono text-sm font-semibold text-[#f8fafc] hidden sm:block">
              <span className="text-[#10b981]">alex</span>
              <span className="text-[#475569]">@</span>
              <span>sdet</span>
              <span className="text-[#475569]">:~$</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs text-[#94a3b8] hover:text-[#10b981] px-3 py-2 rounded transition-colors hover:bg-[#10b981]/5 border border-transparent hover:border-[#10b981]/20"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 font-mono text-xs bg-[#10b981] text-[#0f172a] font-semibold px-4 py-2 rounded hover:bg-[#34d399] transition-colors"
            >
              Hire Me
            </a>
          </div>

          <button
            className="md:hidden text-[#94a3b8] hover:text-[#10b981] transition-colors p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0f172a] border-b border-[#334155]">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block font-mono text-sm text-[#94a3b8] hover:text-[#10b981] py-2 px-3 rounded hover:bg-[#10b981]/5 transition-colors"
              >
                <span className="text-[#475569] mr-2">&gt;</span>
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block font-mono text-sm bg-[#10b981] text-[#0f172a] font-semibold px-4 py-2 rounded mt-3 text-center hover:bg-[#34d399] transition-colors"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
