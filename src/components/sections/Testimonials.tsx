"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "I was losing at least 10 jobs a week to missed calls. In the first month with Viloquent, we captured 47 calls we'd have sent to voicemail. It paid for itself in week one.",
    author: "Mike D.",
    business: "Rapid Response HVAC",
    location: "Austin, TX",
    type: "HVAC",
    initials: "MD",
    avatarGradient: "from-amber-500/30 to-amber-700/10",
    ring: "ring-amber-500/20",
  },
  {
    quote:
      "My crew thought AI was going to replace them. Instead, it just handles the calls when we're on jobs. It's like hiring a receptionist who never sleeps, never takes lunch, and never puts someone on hold.",
    author: "Jessica T.",
    business: "T&J Plumbing",
    location: "Denver, CO",
    type: "Plumbing",
    initials: "JT",
    avatarGradient: "from-sky-500/30 to-sky-700/10",
    ring: "ring-sky-500/20",
  },
  {
    quote:
      "The follow-up feature alone paid for six months of the subscription. It rebooked three jobs from quotes we'd completely given up on — customers came back because the AI reached out, not me.",
    author: "Carlos R.",
    business: "Greenfield Lawn & Landscape",
    location: "Orlando, FL",
    type: "Lawn Care",
    initials: "CR",
    avatarGradient: "from-emerald-500/30 to-emerald-700/10",
    ring: "ring-emerald-500/20",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-[#09090b] py-24 overflow-hidden">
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

      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <div className="h-px w-6 bg-[#ea580c]" />
            <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
              Testimonials
            </span>
            <div className="h-px w-6 bg-[#ea580c]" />
          </div>
          <h2
            className="text-white font-bold text-4xl md:text-[52px] leading-tight"
            style={{ letterSpacing: "-1px" }}
          >
            Businesses that stopped missing calls.
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
              className="relative rounded-2xl p-px group"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 60%, rgba(234,88,12,0.08) 100%)",
              }}
            >
              <div className="relative rounded-2xl bg-[#0d0d0f] p-7 h-full flex flex-col overflow-hidden">
                {/* Top shimmer */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(234,88,12,0.04), transparent)",
                  }}
                />

                {/* Large quote mark */}
                <div
                  className="text-[#ea580c]/15 mb-3 select-none leading-none"
                  style={{ fontSize: "72px", fontFamily: "Georgia, serif" }}
                >
                  &ldquo;
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <svg
                      key={si}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="#ea580c"
                      stroke="none"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-white/75 text-sm leading-relaxed flex-1 mb-6">
                  {t.quote}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.avatarGradient} ring-1 ${t.ring} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-xs font-semibold text-white/70">
                      {t.initials}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-semibold">{t.author}</div>
                    <div className="text-[#a1a1aa] text-xs truncate">
                      {t.business} · {t.location}
                    </div>
                  </div>
                  <span className="text-[10px] text-[#ea580c]/70 bg-[#ea580c]/10 px-2 py-1 rounded-full uppercase tracking-wider font-medium flex-shrink-0">
                    {t.type}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
