"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePostHog } from "posthog-js/react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const businessTypes = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Lawn Care",
  "Roofing",
  "Painting",
  "Other",
];

export default function WaitlistModal({ isOpen, onClose }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const posthog = usePostHog();

  // Track modal open
  useEffect(() => {
    if (isOpen) posthog?.capture("waitlist_modal_opened");
  }, [isOpen, posthog]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Reset form when closed
  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => {
        setName("");
        setEmail("");
        setBusinessType("");
        setStatus("idle");
        setErrorMsg("");
      }, 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, businessType }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        posthog?.capture("waitlist_signup_failed", { error: data.error || "unknown_error" });
        return;
      }

      setStatus("success");
      posthog?.capture("waitlist_signup_completed", { business_type: businessType || "not_specified" });
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
      posthog?.capture("waitlist_signup_failed", { error: "network_error" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              className="relative w-full max-w-[440px] rounded-2xl p-px pointer-events-auto"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 60%, rgba(234,88,12,0.18) 100%)",
              }}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="relative rounded-2xl bg-[#0d0d0f] p-8 overflow-hidden">
                {/* Top shimmer */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Orange glow */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(234,88,12,0.07), transparent)",
                  }}
                />

                {/* Close */}
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute top-4 right-4 w-7 h-7 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/30 hover:text-white hover:border-white/20 transition-all"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>

                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="flex flex-col items-center gap-4 py-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                      className="w-12 h-12 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ea580c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </motion.div>
                    <div>
                      <p className="text-white font-semibold mb-1.5">You&apos;re on the list!</p>
                      <p className="text-[#a1a1aa] text-sm leading-relaxed">
                        We&apos;ll reach out with early access details. Check your inbox for a confirmation.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-1 text-xs text-white/25 hover:text-white/50 transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <>
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-px w-5 bg-[#ea580c]" />
                        <span className="text-[11px] text-[#ea580c] uppercase tracking-widest font-medium">
                          Early Access
                        </span>
                      </div>
                      <h2
                        className="text-white font-bold text-[22px] leading-snug"
                        style={{ letterSpacing: "-0.5px" }}
                      >
                        Join the waitlist
                      </h2>
                      <p className="text-[#a1a1aa] text-sm mt-1.5">
                        Be first when we open new spots.
                      </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        required
                        className="w-full bg-white/[0.05] border border-white/[0.08] rounded-full px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ea580c]/50 focus:bg-white/[0.07] transition-all"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full bg-white/[0.05] border border-white/[0.08] rounded-full px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ea580c]/50 focus:bg-white/[0.07] transition-all"
                      />

                      {/* Business type select */}
                      <div className="relative">
                        <select
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className="w-full bg-white/[0.05] border border-white/[0.08] rounded-full px-5 py-3 pr-10 text-sm focus:outline-none focus:border-[#ea580c]/50 focus:bg-white/[0.07] transition-all appearance-none cursor-pointer"
                          style={{ color: businessType ? "white" : "rgba(255,255,255,0.2)" }}
                        >
                          <option value="" disabled style={{ background: "#0d0d0f", color: "rgba(255,255,255,0.4)" }}>
                            Business type (optional)
                          </option>
                          {businessTypes.map((t) => (
                            <option key={t} value={t} style={{ background: "#0d0d0f", color: "white" }}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </div>
                      </div>

                      {errorMsg && (
                        <p className="text-red-400/90 text-xs px-2">{errorMsg}</p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full bg-white text-black hover:bg-white/90 disabled:opacity-60 py-3 rounded-full text-sm font-medium transition-colors flex items-center justify-center gap-2 mt-1"
                        whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                        whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        {status === "loading" ? (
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
                            Get early access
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
                          </>
                        )}
                      </motion.button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
