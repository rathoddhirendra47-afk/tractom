"use client";

import React from "react";
import { Cpu, ShieldCheck, Zap, Sliders, Star, Sparkles } from "lucide-react";

export default function BrandShowcase() {
  return (
    <div className="hidden lg:flex flex-col justify-between w-full max-w-lg p-10 neo-glass rounded-3xl relative overflow-hidden border border-cyan-500/30">
      {/* Decorative Neon Background Orbs */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-cyan-600/25 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Info */}
      <div className="relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase shadow-inner">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Smart Budget PC Optimizer
        </div>

        <h1 className="text-4xl xl:text-5xl font-black text-white leading-tight tracking-tight">
          Build Your Dream PC <br />
          <span className="text-gradient-neon">Within Target Budget</span>
        </h1>

        <p className="text-cyan-200/70 text-base leading-relaxed">
          Ye app aapke target budget ke according sabse powerful hardware parts aur lowest site discount match karke degi.
        </p>

        {/* Key Features List */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-3 text-cyan-200 text-sm font-medium">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
              <Sliders className="w-5 h-5" />
            </div>
            <span>Auto Budget Allocation (CPU, GPU, RAM & NVMe SSD)</span>
          </div>

          <div className="flex items-center gap-3 text-cyan-200 text-sm font-medium">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span>100% Hardware Compatibility & Zero Bottleneck</span>
          </div>

          <div className="flex items-center gap-3 text-cyan-200 text-sm font-medium">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
              <Zap className="w-5 h-5" />
            </div>
            <span>Real-time Lowest Price Site Finder</span>
          </div>
        </div>
      </div>

      {/* Testimonial Widget */}
      <div className="relative z-10 mt-10 p-6 rounded-2xl neo-glass-subtle border border-cyan-500/25 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-teal-500 border-2 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-950">
                AK
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-green-500 border-2 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-950">
                RD
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 border-2 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-950">
                VS
              </div>
            </div>
            <span className="text-xs font-medium text-cyan-200/80 ml-2">
              50,000+ Rigs Custom Built
            </span>
          </div>
          <div className="flex items-center text-amber-400">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="text-xs font-bold text-white ml-1">4.9/5</span>
          </div>
        </div>

        <p className="text-xs italic text-cyan-200/75 leading-relaxed">
          &ldquo;Is app ne mere ₹55,000 budget mein RTX 4060 + i5-12400F combo sabse saste store se dhund kar diya!&rdquo;
        </p>

        {/* Live Metrics */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-cyan-500/15">
          <div className="text-center">
            <div className="text-lg font-black text-white">₹30K - ₹3L+</div>
            <div className="text-[10px] uppercase text-cyan-300/60">Budget Support</div>
          </div>
          <div className="text-center border-x border-cyan-500/15">
            <div className="text-lg font-black text-emerald-400">100%</div>
            <div className="text-[10px] uppercase text-cyan-300/60">Compatibility</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-black text-cyan-400">Lowest</div>
            <div className="text-[10px] uppercase text-cyan-300/60">Site Prices</div>
          </div>
        </div>
      </div>
    </div>
  );
}
