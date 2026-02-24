"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { usePostHog } from "posthog-js/react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const posthog = usePostHog();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        posthog?.capture("newsletter_subscribe_error", { error: data.error || "unknown_error" });
        return;
      }

      setSubmitted(true);
      posthog?.capture("newsletter_subscribed");
    } catch {
      setErrorMsg("Network error. Please try again.");
      posthog?.capture("newsletter_subscribe_error", { error: "network_error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-[#09090b] py-24 overflow-hidden">

      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-70 pointer-events-none"
        style={{
          backgroundImage: "url('https://framerusercontent.com/images/cMSxpaeXFJBvmYAzlldwCL2f25E.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
          backgroundPosition: "left top",
        }}
      />

      {/* Top divider line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      {/* Content — aligned to 1200px grid */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6">

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-2xl p-px"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 60%, rgba(234,88,12,0.12) 100%)",
          }}
        >
          <div className="relative rounded-2xl bg-[#0d0d0f] overflow-hidden">

            {/* Top shimmer */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            {/* Orange glow — bleeds from right */}
            <div
              className="absolute right-0 inset-y-0 w-1/2 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse 80% 100% at 100% 50%, rgba(234,88,12,0.07), transparent)",
              }}
            />

            <div className="relative flex flex-col md:flex-row items-center gap-12 px-10 py-12">

              {/* Left */}
              <motion.div
                className="flex-1 min-w-0"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              >
                {/* Label */}
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="h-px w-6 bg-[#ea580c]" />
                  <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
                    Weekly Insights
                  </span>
                </div>

                <h2
                  className="text-white font-bold text-3xl md:text-[38px] leading-tight mb-4"
                  style={{ letterSpacing: "-0.5px" }}
                >
                  The home service AI<br />
                  playbook, delivered<br />
                  weekly.
                </h2>

                <p className="text-[#a1a1aa] text-sm leading-relaxed max-w-[360px]">
                  Tips on automating customer service, capturing more leads, and growing your trade business — straight to your inbox.
                </p>
              </motion.div>

              {/* Vertical divider — desktop only */}
              <div className="hidden md:block w-px self-stretch bg-white/[0.06]" />

              {/* Right: Form */}
              <motion.div
                className="w-full md:w-[340px] flex-shrink-0"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col items-center gap-4 py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                      className="w-12 h-12 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </motion.div>
                    <div className="text-center">
                      <p className="text-white font-semibold text-sm mb-1">You&apos;re in — check your inbox!</p>
                      <p className="text-white/35 text-xs">First issue lands next Monday.</p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <p className="text-white/50 text-xs mb-4 leading-relaxed">
                      Join 2,000+ home service pros getting the weekly AI playbook. No spam, ever.
                    </p>

                    <div className="space-y-3">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full bg-white/[0.05] border border-white/[0.08] rounded-full px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ea580c]/50 focus:bg-white/[0.07] transition-all"
                      />

                      {errorMsg && (
                        <p className="text-red-400/90 text-xs px-2">{errorMsg}</p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-black hover:bg-white/90 disabled:opacity-60 py-3 rounded-full text-sm font-medium transition-colors flex items-center justify-center gap-2"
                        whileHover={{ scale: loading ? 1 : 1.02 }}
                        whileTap={{ scale: loading ? 1 : 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        {loading ? (
                          <svg
                            className="animate-spin"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                          </svg>
                        ) : (
                          <>
                            Subscribe
                            <div className="bg-black text-white rounded-full p-1 w-6 h-6 flex items-center justify-center">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                              </svg>
                            </div>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                )}
              </motion.div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
