import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[#09090b] border-t border-white/[0.06] overflow-hidden">
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.2] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://framerusercontent.com/images/cMSxpaeXFJBvmYAzlldwCL2f25E.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr] gap-8 py-16 border-b border-white/[0.06]">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-end gap-1">
                <div className="w-3 h-3 bg-white rounded-sm" />
                <div className="w-4 h-5 bg-white rounded-sm rounded-br-none" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Viloquent
              </span>
            </div>

            <p className="text-[#a1a1aa] text-sm leading-relaxed max-w-[240px] mb-6">
              AI phone agents for home service businesses. Never miss a call, never lose a job.
            </p>

            {/* Social links */}
            <div className="flex gap-2.5">
              <a
                href="https://github.com/ToDucThanh"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/35 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/toducthanh"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/35 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-[11px] font-semibold uppercase tracking-widest mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Features",     href: "#feature" },
                { label: "Pricing",      href: "#pricing" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "FAQ",          href: "#faq" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[#a1a1aa] text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white text-[11px] font-semibold uppercase tracking-widest mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Privacy Policy",  href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Cookie Policy",   href: "#" },
                { label: "Security",        href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[#a1a1aa] text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6">
          <p className="text-[#a1a1aa]/40 text-xs">
            © 2026 Viloquent, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#a1a1aa]/40 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
