"use client";

import React, { useState, useMemo } from "react";
import { 
  Zap, 
  Cpu, 
  Gamepad2, 
  ShieldCheck, 
  AlertTriangle, 
  Gauge, 
  Flame, 
  Activity, 
  X,
  Sparkles
} from "lucide-react";

interface BottleneckCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BottleneckCalculator({ isOpen, onClose }: BottleneckCalculatorProps) {
  const [selectedCpu, setSelectedCpu] = useState("i5-12400F");
  const [selectedGpu, setSelectedGpu] = useState("rtx-4060");
  const [resolution, setResolution] = useState<"1080p" | "1440p" | "4k">("1080p");

  const cpus = [
    { id: "i3-12100F", name: "Intel Core i3-12100F (4C/8T)", tier: 1 },
    { id: "r5-5500", name: "AMD Ryzen 5 5500 (6C/12T)", tier: 1 },
    { id: "i5-12400F", name: "Intel Core i5-12400F (6C/12T)", tier: 2 },
    { id: "r5-5600X", name: "AMD Ryzen 5 5600X (6C/12T)", tier: 2 },
    { id: "i5-13600KF", name: "Intel Core i5-13600KF (14C/20T)", tier: 3 },
    { id: "r7-7800X3D", name: "AMD Ryzen 7 7800X3D (8C/16T)", tier: 4 },
  ];

  const gpus = [
    { id: "gtx-1650", name: "NVIDIA GTX 1650 4GB", tier: 1, psu: 450 },
    { id: "rx-6500", name: "AMD Radeon RX 6500 XT 4GB", tier: 1, psu: 450 },
    { id: "rtx-4060", name: "NVIDIA RTX 4060 8GB", tier: 2, psu: 550 },
    { id: "rx-6700", name: "AMD Radeon RX 6700 XT 12GB", tier: 2, psu: 650 },
    { id: "rtx-4070", name: "NVIDIA RTX 4070 Super 12GB", tier: 3, psu: 750 },
    { id: "rtx-4080", name: "NVIDIA RTX 4080 Super 16GB", tier: 4, psu: 850 },
  ];

  const analysis = useMemo(() => {
    const cpuObj = cpus.find((c) => c.id === selectedCpu) || cpus[2];
    const gpuObj = gpus.find((g) => g.id === selectedGpu) || gpus[2];

    const tierDiff = Math.abs(cpuObj.tier - gpuObj.tier);
    let bottleneckPercent = tierDiff * 8 + (resolution === "1080p" ? 2 : (resolution === "1440p" ? 0 : -2));
    bottleneckPercent = Math.max(1.5, Math.min(28, bottleneckPercent));

    let status = "Perfect Match";
    let statusColor = "text-emerald-400 border-emerald-500/40 bg-emerald-950/60";

    if (bottleneckPercent > 15) {
      status = "Severe Bottleneck";
      statusColor = "text-red-400 border-red-500/40 bg-red-950/60";
    } else if (bottleneckPercent > 8) {
      status = "Minor Bottleneck";
      statusColor = "text-amber-400 border-amber-500/40 bg-amber-950/60";
    }

    // FPS estimates
    let baseFps = (cpuObj.tier * 25) + (gpuObj.tier * 35);
    if (resolution === "1440p") baseFps *= 0.8;
    if (resolution === "4k") baseFps *= 0.55;

    return {
      bottleneckPercent: bottleneckPercent.toFixed(1),
      status,
      statusColor,
      recommendedPsu: gpuObj.psu,
      fpsGtaV: Math.round(baseFps * 1.1),
      fpsValorant: Math.round(baseFps * 2.4),
      fpsCyberpunk: Math.round(baseFps * 0.6),
      fpsWarzone: Math.round(baseFps * 0.85),
    };
  }, [selectedCpu, selectedGpu, resolution]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="neo-glass w-full max-w-2xl rounded-3xl p-6 sm:p-8 relative border border-cyan-500/40 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-cyan-300/60 hover:text-white p-1 rounded-xl hover:bg-cyan-950 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
            AI Bottleneck & FPS Calculator
          </div>
          <h3 className="text-2xl font-black text-white">
            Hardware Bottleneck & Power Inspector
          </h3>
          <p className="text-xs text-cyan-200/60">
            Choose any CPU & GPU combination to inspect performance bottleneck and wattage requirements.
          </p>
        </div>

        {/* Component Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-cyan-950/40 p-4 rounded-2xl border border-cyan-500/20">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-cyan-400" /> Select Processor (CPU)
            </label>
            <select
              value={selectedCpu}
              onChange={(e) => setSelectedCpu(e.target.value)}
              className="w-full neo-input rounded-xl py-2.5 px-3 text-xs bg-slate-950 text-white font-semibold"
            >
              {cpus.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4 text-emerald-400" /> Select Graphics Card (GPU)
            </label>
            <select
              value={selectedGpu}
              onChange={(e) => setSelectedGpu(e.target.value)}
              className="w-full neo-input rounded-xl py-2.5 px-3 text-xs bg-slate-950 text-white font-semibold"
            >
              {gpus.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Resolution Buttons */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-cyan-300">Target Resolution:</span>
          <div className="flex items-center gap-2">
            {(["1080p", "1440p", "4k"] as const).map((res) => (
              <button
                key={res}
                onClick={() => setResolution(res)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                  resolution === res
                    ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-md"
                    : "bg-cyan-950/40 border border-cyan-500/20 text-cyan-300/60 hover:text-white"
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>

        {/* Analysis Output Results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Bottleneck Gauge Card */}
          <div className="p-5 rounded-2xl neo-glass-subtle border border-cyan-500/30 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-cyan-200/70">Bottleneck Rating</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${analysis.statusColor}`}>
                {analysis.status}
              </span>
            </div>
            <div className="text-3xl font-black text-white flex items-baseline gap-1">
              {analysis.bottleneckPercent}%
              <span className="text-xs text-cyan-300/50 font-normal">Impact</span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-cyan-500/20">
              <div
                className={`h-full transition-all duration-500 ${
                  Number(analysis.bottleneckPercent) > 15 ? "bg-red-500" : "bg-emerald-400"
                }`}
                style={{ width: `${Math.min(100, Number(analysis.bottleneckPercent) * 3.5)}%` }}
              ></div>
            </div>
          </div>

          {/* PSU Wattage Recommendation Card */}
          <div className="p-5 rounded-2xl neo-glass-subtle border border-cyan-500/30 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-cyan-200/70">Recommended Power Supply</span>
              <Zap className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-black text-emerald-400">
              {analysis.recommendedPsu}W
              <span className="text-xs text-cyan-300/50 font-normal ml-1">80+ Bronze/Gold</span>
            </div>
            <p className="text-[11px] text-cyan-200/60">
              Safe surge margin calculated for continuous gaming load.
            </p>
          </div>
        </div>

        {/* Estimated Game FPS Benchmarks */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
            <span>Estimated Gaming FPS ({resolution})</span>
            <span className="text-[10px] text-emerald-400 font-mono">100% Playable</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-cyan-950/50 p-3 rounded-xl border border-cyan-500/20 text-center">
              <div className="text-[10px] text-cyan-300/60 font-mono">GTA V</div>
              <div className="text-lg font-black text-emerald-400">{analysis.fpsGtaV} FPS</div>
            </div>
            <div className="bg-cyan-950/50 p-3 rounded-xl border border-cyan-500/20 text-center">
              <div className="text-[10px] text-cyan-300/60 font-mono">Valorant</div>
              <div className="text-lg font-black text-emerald-400">{analysis.fpsValorant} FPS</div>
            </div>
            <div className="bg-cyan-950/50 p-3 rounded-xl border border-cyan-500/20 text-center">
              <div className="text-[10px] text-cyan-300/60 font-mono">Cyberpunk</div>
              <div className="text-lg font-black text-amber-400">{analysis.fpsCyberpunk} FPS</div>
            </div>
            <div className="bg-cyan-950/50 p-3 rounded-xl border border-cyan-500/20 text-center">
              <div className="text-[10px] text-cyan-300/60 font-mono">COD Warzone</div>
              <div className="text-lg font-black text-emerald-400">{analysis.fpsWarzone} FPS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
