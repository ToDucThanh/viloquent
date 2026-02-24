"use client";

import { useModal } from "@/context/ModalContext";
import { motion } from "framer-motion";
import { useState } from "react";
import { usePostHog } from "posthog-js/react";

const tiers = [
  {
    name: "Starter",
    monthlyPrice: 99,
    annualPrice: 79,
    description: "Perfect for solo operators and small crews.",
    features: [
      "1 AI phone agent",
      "Up to 200 calls / month",
      "Call transcripts",
      "Google Calendar sync",
      "Email support",
    ],
    cta: "Start free trial",
    highlight: false,
    badge: null,
  },
  {
    name: "Growth",
    monthlyPrice: 249,
    annualPrice: 199,
    description: "For growing teams that can't miss a single lead.",
    features: [
      "3 AI phone agents",
      "Unlimited calls",
      "Transcripts + call recordings",
      "All integrations — ServiceTitan, Jobber, HouseCall Pro",
      "Advanced analytics dashboard",
      "Custom AI persona & script",
      "Priority support",
    ],
    cta: "Start free trial",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    annualPrice: null,
    description: "Multi-location operations and franchises.",
    features: [
      "Unlimited AI agents",
      "Unlimited calls",
      "Everything in Growth",
      "White-label option",
      "Dedicated success manager",
      "Custom API integrations",
      "99.9% uptime SLA",
    ],
    cta: "Talk to sales",
    highlight: false,
    badge: null,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const { openWaitlist, openDemo } = useModal();
  const posthog = usePostHog();

  return (
    <section id="pricing" className="relative bg-[#09090b] py-24 overflow-hidden">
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
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <div className="h-px w-6 bg-[#ea580c]" />
            <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
              Pricing
            </span>
            <div className="h-px w-6 bg-[#ea580c]" />
          </div>
          <h2
            className="text-white font-bold text-4xl md:text-[52px] leading-tight mb-4"
            style={{ letterSpacing: "-1px" }}
          >
            Simple, transparent pricing.
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-[440px] mx-auto mb-8">
            No setup fees. No per-call charges. Cancel anytime.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-full p-1">
            <button
              type="button"
              onClick={() => { setAnnual(false); posthog?.capture("pricing_billing_toggle", { billing: "monthly" }); }}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                !annual ? "bg-white text-black" : "text-white/40 hover:text-white/70"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => { setAnnual(true); posthog?.capture("pricing_billing_toggle", { billing: "annual" }); }}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-2 ${
                annual ? "bg-white text-black" : "text-white/40 hover:text-white/70"
              }`}
            >
              Annual
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold transition-all ${
                  annual
                    ? "bg-[#ea580c] text-white"
                    : "bg-[#ea580c]/20 text-[#ea580c]"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
              className="relative rounded-2xl p-px"
              style={{
                background: tier.highlight
                  ? "linear-gradient(135deg, rgba(234,88,12,0.6) 0%, rgba(234,88,12,0.2) 50%, rgba(255,255,255,0.05) 100%)"
                  : "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 60%, rgba(234,88,12,0.08) 100%)",
              }}
            >
              {/* Popular badge */}
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-[#ea580c] text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                    {tier.badge}
                  </div>
                </div>
              )}

              <div className="relative rounded-2xl bg-[#0d0d0f] p-8 h-full flex flex-col overflow-hidden">
                {/* Top shimmer */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                {/* Highlight glow */}
                {tier.highlight && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(234,88,12,0.08), transparent)",
                    }}
                  />
                )}

                {/* Name + description */}
                <div className="mb-6">
                  <h3 className="text-white font-semibold text-lg mb-1">{tier.name}</h3>
                  <p className="text-[#a1a1aa] text-sm">{tier.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  {tier.monthlyPrice === null ? (
                    <div className="text-4xl font-bold text-white tracking-tight">
                      Custom
                    </div>
                  ) : (
                    <div className="flex items-end gap-1.5">
                      <span className="text-4xl font-bold text-white tracking-tight">
                        ${annual ? tier.annualPrice : tier.monthlyPrice}
                      </span>
                      <span className="text-[#a1a1aa] text-sm mb-1">/ month</span>
                    </div>
                  )}
                  {tier.monthlyPrice !== null && annual && (
                    <p className="text-[11px] text-[#ea580c] mt-1.5">
                      Billed annually — saves $
                      {((tier.monthlyPrice - tier.annualPrice!) * 12).toLocaleString()}
                      /yr
                    </p>
                  )}
                </div>

                {/* Feature list */}
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <div className="w-4 h-4 rounded-full bg-[#ea580c]/15 border border-[#ea580c]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg
                          width="8"
                          height="8"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#ea580c"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </div>
                      <span className="text-[#a1a1aa] text-sm leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.button
                  type="button"
                  onClick={() => {
                    posthog?.capture("cta_clicked", {
                      cta: tier.name === "Enterprise" ? "talk_to_sales" : "start_free_trial",
                      location: "pricing",
                      plan: tier.name.toLowerCase(),
                      billing: annual ? "annual" : "monthly",
                    });
                    if (tier.name === "Enterprise") openDemo(); else openWaitlist();
                  }}
                  className={`w-full py-3 rounded-full text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                    tier.highlight
                      ? "bg-white text-black hover:bg-white/90"
                      : "bg-white/[0.06] border border-white/15 text-white hover:bg-white/10"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {tier.cta}
                  {tier.highlight && (
                    <div className="bg-black text-white rounded-full p-1 w-5 h-5 flex items-center justify-center">
                      <svg
                        width="10"
                        height="10"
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
                  )}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trial note */}
        <motion.p
          className="text-center text-[#a1a1aa] text-xs mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
