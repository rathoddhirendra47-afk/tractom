"use client";

import React from "react";
import { Cpu, Globe, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full max-w-7xl mx-auto flex items-center justify-between py-6 px-6 relative z-20">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-teal-500 to-emerald-500 flex items-center justify-center glow-cyan group-hover:scale-105 transition-transform duration-300">
          <Cpu className="w-6 h-6 text-slate-950 stroke-[2.5]" />
        </div>
        <div>
          <span className="text-xl font-black text-white tracking-wider">
            TRACTOM<span className="text-cyan-400 font-normal">.RIG MATRIX</span>
          </span>
          <div className="text-[10px] text-cyan-300/70 uppercase tracking-widest font-mono flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            Cyber Budget PC Builder
          </div>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full neo-glass-subtle text-xs text-cyan-200/80 border border-cyan-500/20">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>IN / EN</span>
        </div>

        <a
          href="#build-pc"
          className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/70 border border-cyan-500/30 text-xs font-semibold text-cyan-200 hover:text-white transition-all group shadow-md"
        >
          <span>Explore Rig Builder</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-emerald-400" />
        </a>
      </div>
    </header>
  );
}
