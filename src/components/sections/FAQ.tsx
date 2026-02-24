"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePostHog } from "posthog-js/react";
import { useModal } from "@/context/ModalContext";

const faqs = [
  {
    q: "What happens if the AI can't answer a question?",
    a: "Viloquent is trained to handle the most common home service inquiries — booking, pricing, availability, and job details. If a call goes outside its scope, it gracefully takes a message and escalates to your team with a full transcript, so you have complete context before calling back.",
  },
  {
    q: "Does it integrate with ServiceTitan, Jobber, or HouseCall Pro?",
    a: "Yes. Viloquent has native integrations with ServiceTitan, Jobber, HouseCall Pro, and Google Calendar out of the box. Enterprise plans also support custom API integrations with any scheduling or CRM system you use.",
  },
  {
    q: "How long does setup take?",
    a: "Most businesses are live within 24 hours. You connect your calendar, walk through a 10-minute onboarding call with our team, and your AI agent starts handling calls the same day. No technical skills required.",
  },
  {
    q: "Can I customize what the AI says and how it sounds?",
    a: "Absolutely. You choose the agent's name, voice, and tone. You can provide a custom script for common scenarios, set specific qualification questions per job type, and update availability rules anytime from the dashboard.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — all plans include a 14-day free trial. No credit card required to start. You get full access to every feature in your chosen tier so you can see the real impact before committing.",
  },
  {
    q: "What if a customer demands to speak with a human?",
    a: "The AI detects escalation triggers and can transfer the call directly to your phone, take a callback request, or send you an urgent SMS alert — whichever you prefer. You configure the escalation rules from your dashboard.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const posthog = usePostHog();
  const { openDemo } = useModal();

  return (
    <section id="faq" className="relative bg-[#09090b] py-24 overflow-hidden">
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
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12 md:gap-20 items-start">

          {/* Left: sticky heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="md:sticky md:top-32"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div className="h-px w-6 bg-[#ea580c]" />
              <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
                FAQ
              </span>
            </div>
            <h2
              className="text-white font-bold text-4xl md:text-[48px] leading-tight mb-4"
              style={{ letterSpacing: "-1px" }}
            >
              Common questions.
            </h2>
            <p className="text-[#a1a1aa] text-sm leading-relaxed">
              Can&apos;t find what you&apos;re looking for?{" "}
              <button
                type="button"
                onClick={() => { posthog?.capture("cta_clicked", { cta: "talk_to_team", location: "faq" }); openDemo(); }}
                className="text-[#ea580c] hover:text-orange-400 transition-colors"
              >
                Talk to our team →
              </button>
            </p>
          </motion.div>

          {/* Right: accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="space-y-2"
          >
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="relative rounded-xl p-px transition-all duration-300"
                style={{
                  background:
                    open === i
                      ? "linear-gradient(135deg, rgba(234,88,12,0.35) 0%, rgba(234,88,12,0.1) 60%, rgba(255,255,255,0.04) 100%)"
                      : "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                }}
              >
                <div className="rounded-xl bg-[#0d0d0f] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      const next = open === i ? null : i;
                      setOpen(next);
                      if (next !== null) posthog?.capture("faq_item_expanded", { question: faq.q, index: i });
                    }}
                    className="w-full flex items-center justify-between px-6 py-5 text-left group"
                  >
                    <span
                      className={`text-sm font-medium leading-snug pr-4 transition-colors ${
                        open === i
                          ? "text-white"
                          : "text-white/65 group-hover:text-white"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        open === i
                          ? "border-[#ea580c] bg-[#ea580c]/10 text-[#ea580c]"
                          : "border-white/15 text-white/30"
                      }`}
                    >
                      <motion.svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ rotate: open === i ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <path d="M12 5v14M5 12h14" />
                      </motion.svg>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-6 pb-5">
                          <div className="h-px bg-white/[0.05] mb-4" />
                          <p className="text-[#a1a1aa] text-sm leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
