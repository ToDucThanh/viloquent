"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useModal } from "@/context/ModalContext";
import { usePostHog } from "posthog-js/react";

const convList = [
  { name: "Sarah M.", topic: "AC Repair",    status: "Qualifying",        dot: "bg-amber-400",   time: "2m"  },
  { name: "James R.", topic: "Plumbing",     status: "Booking confirmed", dot: "bg-emerald-400", time: "8m"  },
  { name: "Maria L.", topic: "Lawn Care",    status: "Scheduled",         dot: "bg-[#ea580c]",   time: "15m" },
  { name: "Derek W.", topic: "Electrical",   status: "Completed",         dot: "bg-white/30",    time: "22m" },
  { name: "Tom B.",   topic: "HVAC Service", status: "Qualifying",        dot: "bg-amber-400",   time: "31m" },
] as const;

type ConvMsg = { role: "customer" | "ai"; text: string; confirmed?: true };
type ConvEntry = { topic: string; dot: string; messages: ConvMsg[] };

const convData: Record<string, ConvEntry> = {
  "Sarah M.": {
    topic: "AC Repair", dot: "bg-amber-400",
    messages: [
      { role: "customer", text: "Hi, my AC stopped working last night. Can someone come today?" },
      { role: "ai",       text: "Hi Sarah! Absolutely, we can help. Can I confirm your address is still 4821 Maple Drive?" },
      { role: "customer", text: "Yes, that's correct." },
      { role: "ai",       text: "Got it. Is this a central AC unit or a window unit?" },
      { role: "customer", text: "Central AC. It's running but not cooling at all." },
      { role: "ai",       text: "Sounds like a refrigerant or compressor issue. Our HVAC tech will do a full diagnostic on arrival." },
      { role: "customer", text: "Great, how soon can someone come?" },
      { role: "ai",       text: "We have a 2:30 PM slot available today. Does that work for you?" },
      { role: "customer", text: "Yes, 2:30 works perfectly." },
      { role: "ai",       text: "Booked! Confirmation sent. Tech will call 30 min before arrival."},
    ],
  },
  "James R.": {
    topic: "Plumbing", dot: "bg-emerald-400",
    messages: [
      { role: "customer", text: "I have a leaking pipe under my kitchen sink. It's getting worse." },
      { role: "ai",       text: "Hi James! We can get someone out quickly. Is 22 Oak Street still your address?" },
      { role: "customer", text: "Yes, that's right." },
      { role: "ai",       text: "How bad is the leak — a drip or actively pooling water?" },
      { role: "customer", text: "It's pooling. I put a bucket under it." },
      { role: "ai",       text: "That's urgent. We can have a plumber there today at 1 PM. Does that work?" },
      { role: "customer", text: "Yes please, as soon as possible." },
      { role: "ai",       text: "Booked! Plumber arrives between 1-2 PM. Confirmation sent." },
    ],
  },
  "Maria L.": {
    topic: "Lawn Care", dot: "bg-[#ea580c]",
    messages: [
      { role: "customer", text: "Hi, I need my lawn mowed and edges trimmed this week." },
      { role: "ai",       text: "Hi Maria! Happy to help. Is 87 Birchwood Lane still your address?" },
      { role: "customer", text: "Yes, that's me." },
      { role: "ai",       text: "Standard full-lawn service, or any specific areas to focus on?" },
      { role: "customer", text: "Full lawn please, front and back." },
      { role: "ai",       text: "We have Thursday at 9 AM available. Does that work for you?" },
      { role: "customer", text: "Thursday morning is perfect." },
      { role: "ai",       text: "Scheduled! You'll receive a reminder the evening before." },
    ],
  },
  "Derek W.": {
    topic: "Electrical", dot: "bg-white/30",
    messages: [
      { role: "customer", text: "One of my wall outlets stopped working. Nothing plugged in works." },
      { role: "ai",       text: "Hi Derek! Could be a tripped GFCI or breaker. Is 312 Elmwood Ave still your address?" },
      { role: "customer", text: "Yes, correct." },
      { role: "ai",       text: "Have you checked if any breakers in your panel are flipped?" },
      { role: "customer", text: "Checked, everything looks fine in the panel." },
      { role: "ai",       text: "Understood. We have an electrician available today at 4 PM. Does that work?" },
      { role: "customer", text: "Yes, 4 PM works." },
      { role: "ai",       text: "Booked! Our electrician will be there at 4 PM." },
    ],
  },
  "Tom B.": {
    topic: "HVAC Service", dot: "bg-amber-400",
    messages: [
      { role: "customer", text: "My furnace is making a loud banging noise every time it starts." },
      { role: "ai",       text: "Hi Tom! That sounds urgent. Is 55 Cedar Drive still your address?" },
      { role: "customer", text: "Yes, that's right." },
      { role: "ai",       text: "Is the furnace still running, or has it shut itself off?" },
      { role: "customer", text: "Still running, but the banging on startup is really loud." },
      { role: "ai",       text: "Could be a loose blower wheel or delayed ignition — both need attention soon. Can someone be home today at 3 PM?" },
    ],
  },
};

export default function Hero() {
  const { openWaitlist, openDemo } = useModal();
  const posthog = usePostHog();
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const convListRef = useRef<HTMLDivElement>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);
  const [showConvHint, setShowConvHint] = useState(false);
  const [selectedConv, setSelectedConv] = useState("Sarah M.");

  const handleConvSelect = (name: string) => {
    if (name === selectedConv) return;
    setSelectedConv(name);
    setShowScrollHint(false);
    if (chatContainerRef.current) chatContainerRef.current.scrollTop = 0;
    // Show hint after new messages animate in
    setTimeout(() => {
      const el = chatContainerRef.current;
      if (el && el.scrollHeight > el.clientHeight) setShowScrollHint(true);
    }, 1200);
  };

  useEffect(() => {
    const makeScroller = (
      ref: React.RefObject<HTMLDivElement | null>,
      setHint: (v: boolean) => void,
      duration: number,
    ) => () => {
      const el = ref.current;
      if (!el) return;
      const start = el.scrollTop;
      const end = el.scrollHeight - el.clientHeight;
      const distance = end - start;
      if (distance <= 0) { setHint(false); return; }
      const startTime = performance.now();
      const ease = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        el.scrollTop = start + distance * ease(progress);
        if (progress < 1) requestAnimationFrame(step);
        else setHint(false);
      };
      requestAnimationFrame(step);
    };

    // Conv list — show hint early, scroll first
    const t1 = setTimeout(() => setShowConvHint(true), 1000);
    const t2 = setTimeout(makeScroller(convListRef, setShowConvHint, 2400), 1600);

    // Chat — show hint slightly later, scroll after conv list starts
    const t3 = setTimeout(() => setShowScrollHint(true), 1500);
    const t4 = setTimeout(makeScroller(chatContainerRef, setShowScrollHint, 3200), 2200);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen bg-[#09090b] flex flex-col items-center justify-center pt-32 pb-[84px] overflow-hidden selection:bg-orange-500/30">

      {/* Horizontal Grid Lines */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute left-0 right-0 top-[80px] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </div>

      {/* Corner Markers */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        <div className="absolute top-[80px] left-0 w-3 h-3 border-l border-t border-[#ea580c]" />
        <div className="absolute top-[80px] right-0 w-3 h-3 border-r border-t border-[#ea580c]" />
      </div>

      {/* S-Curve Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[1000px] z-0 opacity-90">
        <Image
          src="https://framerusercontent.com/images/r6pHfDhMxVww0zZw2iWCuoY.png"
          alt="Background glow"
          fill
          className="object-cover object-top"
          priority
          unoptimized
        />
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 120% 100% at 50% 40%, transparent 35%, #09090b 80%)" }}
      />

      {/* Bullet Trails */}
      <svg className="absolute inset-0 z-50 w-full h-full pointer-events-none overflow-hidden">
        <defs>
          <linearGradient id="bulletGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,150,0,0)" />
            <stop offset="40%" stopColor="rgba(255,120,0,1)" />
            <stop offset="100%" stopColor="rgba(255,220,150,1)" />
          </linearGradient>
        </defs>
        <motion.rect x="15%" y="80%" width="2" height="50" fill="url(#bulletGrad)" filter="blur(1px)"
          initial={{ y: 0, opacity: 0 }} animate={{ y: [0, -450], opacity: [0, 1, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }} />
        <motion.rect x="8%" y="80%" width="2" height="80" fill="url(#bulletGrad)" filter="blur(1px)"
          initial={{ y: 0, opacity: 0 }} animate={{ y: [0, -350], opacity: [0, 1, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: 0.8, ease: "linear" }} />
        <motion.rect x="92%" y="80%" width="2" height="150" fill="url(#bulletGrad)" filter="blur(1px)"
          initial={{ y: 0, opacity: 0 }} animate={{ y: [0, -600], opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: 0.4, ease: "linear" }} />
      </svg>

      {/* Dot Pattern */}
      <div
        className="absolute inset-0 z-[2] opacity-70 pointer-events-none"
        style={{
          backgroundImage: "url('https://framerusercontent.com/images/cMSxpaeXFJBvmYAzlldwCL2f25E.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
          backgroundPosition: "left top",
        }}
      />

      {/* Bottom gradient fade */}
      <div
        className="absolute inset-x-0 bottom-0 z-[2] pointer-events-none"
        style={{ height: "400px", background: "linear-gradient(to top, #09090b 0%, #09090b 40%, transparent 100%)" }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[850px] px-6 mt-12 mb-10">

        {/* Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="border border-[#ea580c]/40 bg-[#ea580c]/10 text-gray-200 text-sm px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ea580c] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ea580c]" />
            </span>
            Never miss a customer call again
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-white font-bold mb-6 text-[44px] sm:text-[60px] md:text-[75px] leading-[1.05] sm:leading-[1] md:leading-[75px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          style={{ letterSpacing: "-1.5px" }}
        >
          Every missed call<br/>
          is a booked job<br/>
          for your competitor
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-white text-lg sm:text-xl max-w-[650px] mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          Viloquent deploys AI agents that answer calls, qualify leads, and schedule jobs 24/7 — so your business never loses a customer to voicemail again.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          <motion.button
            onClick={() => { posthog?.capture("cta_clicked", { cta: "get_started", location: "hero" }); openWaitlist(); }}
            className="bg-white text-black px-6 py-3.5 rounded-full font-medium flex items-center gap-2 hover:bg-white/90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Get Started
            <div className="bg-black text-white rounded-full p-1 w-6 h-6 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </motion.button>

          <motion.button
            onClick={() => { posthog?.capture("cta_clicked", { cta: "request_demo", location: "hero" }); openDemo(); }}
            className="bg-white/[0.06] border border-white/20 text-white px-8 py-3.5 rounded-full font-medium hover:bg-white/10 transition-colors backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Request a demo
          </motion.button>
        </motion.div>
      </div>

      {/* Product Visual — Conversation Dashboard */}
      <motion.div
        className="relative z-10 w-full max-w-[960px] px-4 md:px-6 mb-8"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.5 }}
      >
        <div
          className="relative rounded-2xl p-px"
          style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.03))" }}
        >
          <div className="relative rounded-2xl bg-[#0d0d0f] overflow-hidden">
            {/* Top shimmer */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Tab Bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.07] bg-[#0a0a0c]">
              <div className="flex gap-1.5 flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
              </div>
              <div className="flex items-center gap-1 flex-1 justify-center">
                <div className="text-[11px] px-3 py-1 rounded-md bg-white/[0.08] text-white/90 font-medium">Conversations</div>
                <div className="text-[11px] px-3 py-1 text-white/30">Calendar</div>
                <div className="text-[11px] px-3 py-1 text-white/30">Analytics</div>
              </div>
              <div className="w-4 h-4 rounded-sm bg-white/[0.07] flex-shrink-0" />
            </div>

            {/* Body */}
            <div className="flex h-[268px]">

              {/* Left: Conversation list — hidden on mobile to prevent overflow */}
              <div className="hidden sm:flex w-[210px] flex-shrink-0 border-r border-white/[0.07] flex-col">
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/[0.05]">
                  <span className="text-[10px] text-white/30 uppercase tracking-widest">Active</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-[#ea580c]/15 text-[#ea580c] rounded-full font-medium">5</span>
                </div>
                <div className="flex-1 relative overflow-hidden">
                  <div
                    ref={convListRef}
                    className="h-full divide-y divide-white/[0.04] overflow-y-auto"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    onScroll={() => setShowConvHint(false)}
                  >
                    {convList.map((c, i) => {
                      const isActive = selectedConv === c.name;
                      return (
                        <motion.div
                          key={c.name}
                          className={`px-3 py-2.5 cursor-pointer transition-colors ${isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"}`}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.08, duration: 0.35, ease: "easeOut" }}
                          onClick={() => handleConvSelect(c.name)}
                        >
                          <div className="flex items-center justify-between mb-0.5">
                            <span className={`text-[11px] font-semibold ${isActive ? "text-white" : "text-white/60"}`}>{c.name}</span>
                            <span className="text-[9px] text-white/20">{c.time} ago</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                            <span className="text-[10px] text-white/40 truncate">{c.status}</span>
                          </div>
                          <div className="text-[10px] text-white/20 mt-0.5">{c.topic}</div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Scroll hint */}
                  <AnimatePresence>
                    {showConvHint && (
                      <motion.div
                        className="absolute inset-x-0 bottom-0 flex flex-col items-center pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div
                          className="absolute inset-x-0 bottom-0 h-10"
                          style={{ background: "linear-gradient(to top, #0d0d0f 10%, transparent)" }}
                        />
                        <motion.div
                          className="relative z-10 mb-1 text-[#ea580c]/60"
                          animate={{ y: [0, 3, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right: Live chat panel */}
              <div className="flex-1 flex flex-col min-w-0">
                {/* Chat header */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.07]">
                  {selectedConv === "Sarah M." ? (
                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${convData[selectedConv].dot}`} />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  )}
                  <span className={`text-[11px] font-medium ${selectedConv === "Sarah M." ? "text-white/50" : "text-white/25"}`}>
                    {selectedConv === "Sarah M." ? "Live" : "Ended"}
                  </span>
                  <span className="text-[11px] text-white/20">·</span>
                  <span className="text-[11px] text-white/50">{convData[selectedConv].topic}</span>
                  <span className="text-[11px] text-white/20">·</span>
                  <span className="text-[11px] text-white/50">{selectedConv}</span>
                </div>

                {/* Messages */}
                <div className="flex-1 relative overflow-hidden">
                  <div
                    ref={chatContainerRef}
                    className="h-full px-4 py-3 overflow-y-auto"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    onScroll={() => setShowScrollHint(false)}
                  >
                  <div key={selectedConv} className="space-y-2.5">
                    {convData[selectedConv].messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        className={`flex ${msg.role === "ai" ? "justify-end" : "justify-start"}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 + i * 0.08, duration: 0.3, ease: "easeOut" }}
                      >
                        <div
                          className={`max-w-[75%] px-3 py-2 rounded-xl text-[11px] leading-relaxed ${
                            msg.role === "ai"
                              ? msg.confirmed
                                ? "bg-emerald-500/15 border border-emerald-500/25 text-emerald-300"
                                : "bg-[#ea580c]/10 border border-[#ea580c]/20 text-white/80"
                              : "bg-white/[0.06] text-white/60"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  </div>

                  {/* Scroll hint — gradient + bouncing chevron */}
                  <AnimatePresence>
                    {showScrollHint && (
                      <motion.div
                        className="absolute inset-x-0 bottom-0 flex flex-col items-center pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div
                          className="absolute inset-x-0 bottom-0 h-10"
                          style={{ background: "linear-gradient(to top, #0d0d0f 10%, transparent)" }}
                        />
                        <motion.div
                          className="relative z-10 mb-1 text-[#ea580c]/60"
                          animate={{ y: [0, 3, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Stats footer */}
                <div className="border-t border-white/[0.07] px-4 py-2.5 flex gap-6">
                  {[
                    { label: "Calls handled today", value: "47" },
                    { label: "Jobs booked",          value: "23" },
                    { label: "Avg. response",        value: "< 3s" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-[10px] text-white/25">{stat.label}</div>
                      <div className="text-xs font-semibold text-white/70">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Trusted By */}
      <div
        className="absolute inset-0 z-[2] opacity-70 pointer-events-none"
        style={{
          backgroundImage: "url('https://framerusercontent.com/images/cMSxpaeXFJBvmYAzlldwCL2f25E.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
          backgroundPosition: "left top",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[84px] flex items-center justify-center z-10 px-4 md:px-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
      >
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[
              "https://framerusercontent.com/images/JULRia8V0uGJ38m7K35cs2mHM.png",
              "https://framerusercontent.com/images/0g2BAxpvasUh7eDWCbWaHzI5M.png",
              "https://framerusercontent.com/images/2CBydzAi5aIjb2ShPxPHPp1qI.jpg",
              "https://framerusercontent.com/images/w3uLbU7Y52vz44rYeU2HamRqrc.png",
              "https://framerusercontent.com/images/F3qs8afO6hZEJSYnmJd7HhQoBw.png",
            ].map((src, i) => (
              <motion.div
                key={src}
                className="w-7 h-7 rounded-full border-2 border-[#09090b] overflow-hidden flex-shrink-0"
                initial={{ scale: 0, x: -10 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
              >
                <Image src={src} alt={`User ${i + 1}`} width={28} height={28} className="w-full h-full object-cover" unoptimized />
              </motion.div>
            ))}
          </div>
          <motion.span
            className="text-sm text-[#a1a1aa] font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.75 }}
          >
            Trusted by 200+ home service businesses
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}
