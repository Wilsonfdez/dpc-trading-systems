"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Activity, CirclePlay, Mail, Cpu, LineChart, Target, Clock } from "lucide-react";

const systems = [
  {
    name: "DPC Precision",
    type: "Directional System",
    description: "A structured model focused on high-quality continuation setups aligned with market context.",
    icon: Target,
  },
  {
    name: "DPC Cloudy Trend",
    type: "Momentum + EMA Logic",
    description: "A tactical system built around trend behavior, EMA interaction, and execution timing.",
    icon: Activity,
  },
  {
    name: "DPC Orly Micro Range",
    type: "Range Breakout Model",
    description: "Designed to exploit specific intraday range expansion windows with defined risk.",
    icon: Clock,
  },
  {
    name: "DPC Golden Shift",
    type: "Portfolio Stability",
    description: "A disciplined setup-driven system used as part of the broader DPC portfolio approach.",
    icon: LineChart,
  },
];

const pillars = [
  {
    title: "Discipline",
    text: "Execution is only valid when the plan allows it. No forced trades. No emotional decisions.",
  },
  {
    title: "Patience",
    text: "The market does not need to offer a trade every day. Waiting is part of the system.",
  },
  {
    title: "Consistency",
    text: "Long-term results are built through repeatable rules, measured risk, and daily accountability.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05070d] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,180,255,0.18),transparent_35%),radial-gradient(circle_at_top_left,rgba(0,255,180,0.08),transparent_30%)]" />

      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-400/15 border border-cyan-300/30 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-cyan-300" />
          </div>
          <div>
            <p className="font-bold tracking-wide">DPC Trading Systems</p>
            <p className="text-xs text-slate-400">Discipline • Patience • Consistency</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <a href="#systems" className="hover:text-cyan-300 transition">Systems</a>
          <a href="#philosophy" className="hover:text-cyan-300 transition">Philosophy</a>
          <a href="#context" className="hover:text-cyan-300 transition">Context</a>
          <a href="#contact" className="hover:text-cyan-300 transition">Contact</a>
        </nav>
      </header>

      <main className="relative z-10">
        <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200 mb-6">
              <BarChart3 className="w-4 h-4" />
              Quantitative context. Disciplined execution.
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Trading systems built on
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                DPC discipline.
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
              DPC Trading Systems combines market context, structured execution, and risk discipline to build a professional trading framework around one clear identity: Discipline, Patience, and Consistency.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#systems" className="rounded-2xl px-6 py-4 bg-cyan-400 text-slate-950 hover:bg-cyan-300 text-base font-semibold inline-flex items-center justify-center">
                Explore Systems <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#contact" className="rounded-2xl px-6 py-4 border border-slate-700 bg-white/5 hover:bg-white/10 text-base inline-flex items-center justify-center">
                Watch Live Trading <CirclePlay className="ml-2 w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="rounded-[2rem] bg-slate-950/80 border border-slate-800 shadow-2xl shadow-cyan-950/30 p-6 md:p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-slate-400">DPC Market Context</p>
                  <h3 className="text-2xl font-bold text-white">Execution Dashboard</h3>
                </div>
                <div className="px-3 py-1 rounded-full text-xs bg-emerald-400/10 text-emerald-300 border border-emerald-300/20">
                  ACTIVE
                </div>
              </div>

              <div className="space-y-4">
                {[
                  ["Daily Bias", "Bullish", "text-emerald-300"],
                  ["H4 Alignment", "Aligned", "text-emerald-300"],
                  ["ADR Status", "Heavy / Extended", "text-amber-300"],
                  ["Action", "Wait for Reposition", "text-cyan-300"],
                  ["Risk Rule", "One Trade Per Day", "text-white"],
                ].map(([label, value, color]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-4">
                    <span className="text-slate-400">{label}</span>
                    <span className={`font-semibold ${color}`}>{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-cyan-300/10 border border-cyan-300/20 p-5">
                <p className="text-sm text-cyan-200 font-semibold mb-2">DPC Principle</p>
                <p className="text-slate-300 leading-relaxed">
                  A good trade is not the one taken fast. A good trade is the one allowed by the system.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="philosophy" className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-cyan-300 font-semibold mb-3">The DPC Framework</p>
            <h2 className="text-4xl md:text-5xl font-black">Three pillars. One execution identity.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="rounded-3xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.06] transition p-8">
                <ShieldCheck className="w-9 h-9 text-cyan-300 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-3">{pillar.title}</h3>
                <p className="text-slate-300 leading-relaxed">{pillar.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="systems" className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-cyan-300 font-semibold mb-3">Trading Systems</p>
              <h2 className="text-4xl md:text-5xl font-black">A portfolio of specialized edges.</h2>
            </div>
            <p className="text-slate-300 max-w-xl">
              Each system has a role. Some are built for directional continuation. Others are tactical, defensive, or designed around specific market behavior.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systems.map((system) => {
              const Icon = system.icon;
              return (
                <div key={system.name} className="rounded-3xl bg-slate-950/70 border border-slate-800 hover:border-cyan-300/40 transition group p-7">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-300/10 border border-cyan-300/20 flex items-center justify-center mb-6 group-hover:scale-105 transition">
                    <Icon className="w-6 h-6 text-cyan-300" />
                  </div>
                  <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">{system.type}</p>
                  <h3 className="text-xl font-bold text-white mb-3">{system.name}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{system.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="context" className="max-w-7xl mx-auto px-6 py-20">
          <div className="rounded-[2rem] bg-gradient-to-br from-cyan-300/10 to-emerald-300/5 border border-cyan-300/20 p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-cyan-300 font-semibold mb-3">DPC Context</p>
                <h2 className="text-4xl md:text-5xl font-black mb-6">Trade selection starts before the entry.</h2>
                <p className="text-slate-300 text-lg leading-relaxed">
                  DPC Context is designed to read market alignment, ADR exhaustion, volatility pressure, and intraday timing before choosing whether to trade, wait, or let the market reposition.
                </p>
              </div>
              <div className="grid gap-4">
                {[
                  "Daily and H4 alignment",
                  "ADR exhaustion filter",
                  "VIX / NDX pressure reading",
                  "Time-window discipline",
                  "System allocation by regime",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl bg-black/20 border border-white/10 px-5 py-4">
                    <div className="w-2 h-2 rounded-full bg-cyan-300" />
                    <p className="text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-cyan-300 font-semibold mb-3">Coming Soon</p>
          <h2 className="text-4xl md:text-6xl font-black mb-6">DPC Trading Systems is being built.</h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
            This platform will evolve into the official home for DPC systems, documentation, live trading, performance tracking, and future tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:fdez829@gmail.com" className="rounded-2xl px-6 py-4 bg-cyan-400 text-slate-950 hover:bg-cyan-300 text-base font-semibold inline-flex items-center justify-center">
              Contact <Mail className="ml-2 w-5 h-5" />
            </a>
            <a href="#" className="rounded-2xl px-6 py-4 border border-slate-700 bg-white/5 hover:bg-white/10 text-base inline-flex items-center justify-center">
              CirclePlay Channel <CirclePlay className="ml-2 w-5 h-5" />
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 DPC Trading Systems. All rights reserved.</p>
          <p>Discipline • Patience • Consistency</p>
        </div>
      </footer>
    </div>
  );
}

