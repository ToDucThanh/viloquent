"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .19h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    label: "24/7 Availability",
    title: "Answers every call. Day or night.",
    description:
      "Your AI agent picks up in under 3 seconds — no voicemail, no missed leads. Holiday weekends and after-hours included.",
    stat: "< 3s",
    statLabel: "avg. answer time",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    label: "Lead Qualification",
    title: "Knows exactly what to ask.",
    description:
      "Captures job type, address, urgency, and contact info before routing — so your team only touches warm, ready-to-book leads.",
    stat: "3x",
    statLabel: "higher conversion",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    ),
    label: "Direct Scheduling",
    title: "Books jobs straight to your calendar.",
    description:
      "Syncs with ServiceTitan, Jobber, and HouseCall Pro to confirm appointments in real time — no phone tag, no double-booking.",
    stat: "47%",
    statLabel: "more bookings",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
      </svg>
    ),
    label: "Follow-up Engine",
    title: "Turns cold leads warm, automatically.",
    description:
      "Re-engages open quotes, reschedules no-shows, and follows up with past customers without a single manual touchpoint.",
    stat: "28%",
    statLabel: "win-back rate",
  },
];

export default function Features() {
  return (
    <section id="feature" className="relative bg-[#09090b] py-24 overflow-hidden">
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
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div className="h-px w-6 bg-[#ea580c]" />
            <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
              Features
            </span>
          </div>
          <h2
            className="text-white font-bold text-4xl md:text-[52px] leading-tight max-w-[600px]"
            style={{ letterSpacing: "-1px" }}
          >
            Built for businesses that can&apos;t afford to miss a call.
          </h2>
        </motion.div>

        {/* 2×2 feature card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              className="relative rounded-2xl p-px group"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 60%, rgba(234,88,12,0.08) 100%)",
              }}
            >
              <div className="relative rounded-2xl bg-[#0d0d0f] p-8 h-full overflow-hidden">
                {/* Top shimmer */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(234,88,12,0.05), transparent)",
                  }}
                />

                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-[#ea580c]/10 border border-[#ea580c]/20 flex items-center justify-center text-[#ea580c] mb-6">
                  {f.icon}
                </div>

                {/* Label */}
                <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium block mb-2">
                  {f.label}
                </span>

                {/* Title */}
                <h3 className="text-white font-semibold text-xl mb-3 leading-snug">
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-[#a1a1aa] text-sm leading-relaxed mb-8">
                  {f.description}
                </p>

                {/* Stat */}
                <div className="flex items-baseline gap-2 border-t border-white/[0.05] pt-5">
                  <span className="text-3xl font-bold text-white tracking-tight">
                    {f.stat}
                  </span>
                  <span className="text-xs text-white/30 uppercase tracking-wider">
                    {f.statLabel}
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
