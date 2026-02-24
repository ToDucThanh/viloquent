"use client";

import { useModal } from "@/context/ModalContext";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePostHog } from "posthog-js/react";

const navLinks = [
  { href: "#home",         label: "Home" },
  { href: "#feature",      label: "Feature" },
  { href: "#pricing",      label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq",          label: "FAQ" },
];

export default function Navbar() {
  const { openWaitlist, openDemo } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);
  const posthog = usePostHog();

  // Lock body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      {/* Top bar */}
      <nav
        className="fixed top-0 inset-x-0 z-40 h-[84px] flex items-center justify-center"
        style={{ background: "linear-gradient(to bottom, rgba(9,9,11,0.85) 0%, transparent 100%)" }}
      >
        <div className="w-full max-w-[1200px] flex items-center justify-between px-6 md:px-0">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-end gap-1">
              <div className="w-3 h-3 bg-white rounded-sm" />
              <div className="w-4 h-5 bg-white rounded-sm rounded-br-none" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">Viloquent</span>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => posthog?.capture("nav_link_clicked", { label: link.label, section: link.href })}
                className={
                  link.href === "#home"
                    ? "text-white"
                    : "hover:text-white transition-colors"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={() => { posthog?.capture("cta_clicked", { cta: "get_started", location: "navbar" }); openWaitlist(); }}
            className="hidden md:block px-5 py-2 text-sm text-white bg-white/[0.06] border border-white/20 rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm font-medium"
          >
            Get Started
          </button>

          {/* Mobile hamburger — 3 lines animate to × */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex flex-col items-center justify-center gap-[5px] w-10 h-10 text-white"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <motion.div
              className="h-0.5 w-6 bg-white rounded-full origin-center"
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
            <motion.div
              className="h-0.5 w-6 bg-white rounded-full"
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.div
              className="h-0.5 w-6 bg-white rounded-full origin-center"
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-[#09090b] flex flex-col md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {/* Dot pattern */}
            <div
              className="absolute inset-0 opacity-[0.4] pointer-events-none"
              style={{
                backgroundImage:
                  "url('https://framerusercontent.com/images/cMSxpaeXFJBvmYAzlldwCL2f25E.png')",
                backgroundRepeat: "repeat",
                backgroundSize: "80px 80px",
              }}
            />

            {/* Subtle orange glow at top */}
            <div
              className="absolute top-0 inset-x-0 h-[300px] pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 100% at 50% -20%, rgba(234,88,12,0.08), transparent)",
              }}
            />

            {/* Top bar — mirrors navbar height */}
            <div className="relative z-10 h-[84px] flex items-center justify-between px-6 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex items-end gap-1">
                  <div className="w-3 h-3 bg-white rounded-sm" />
                  <div className="w-4 h-5 bg-white rounded-sm rounded-br-none" />
                </div>
                <span className="text-white font-bold text-xl tracking-tight">Viloquent</span>
              </div>
              <button
                type="button"
                onClick={close}
                className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Divider */}
            <div className="relative z-10 h-px mx-6 bg-white/[0.06]" />

            {/* Nav links */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-6 gap-0.5 overflow-y-auto">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.06 + i * 0.06,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => { posthog?.capture("nav_link_clicked", { label: link.label, section: link.href, location: "mobile_drawer" }); close(); }}
                    className="flex items-center gap-5 py-4 group"
                  >
                    {/* Orange accent bar */}
                    <motion.div
                      className="w-px h-7 rounded-full bg-[#ea580c] flex-shrink-0"
                      initial={{ scaleY: 0, opacity: 0 }}
                      whileHover={{ scaleY: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      style={{ originY: 0.5 }}
                    />
                    <span
                      className="text-[32px] font-bold text-white/40 group-hover:text-white transition-colors duration-200 leading-none"
                      style={{ letterSpacing: "-0.5px" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.3, ease: "easeOut" }}
              className="relative z-10 px-6 pb-10 flex-shrink-0"
            >
              <div className="h-px bg-white/[0.06] mb-6" />
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => { posthog?.capture("cta_clicked", { cta: "get_started", location: "navbar_mobile" }); openWaitlist(); close(); }}
                  className="w-full bg-white text-black py-4 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/90 transition-colors"
                >
                  Get Started
                  <div className="bg-black text-white rounded-full p-1 w-6 h-6 flex items-center justify-center">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => { posthog?.capture("cta_clicked", { cta: "request_demo", location: "navbar_mobile" }); openDemo(); close(); }}
                  className="w-full bg-white/[0.06] border border-white/15 text-white py-4 rounded-full text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  Request a demo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
