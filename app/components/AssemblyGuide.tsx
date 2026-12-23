"use client";

import React, { useState } from "react";
import { 
  CheckCircle2, 
  Wrench, 
  Cpu, 
  Layers, 
  HardDrive, 
  Zap, 
  Gamepad2, 
  Box, 
  Monitor, 
  AlertCircle,
  ChevronRight
} from "lucide-react";

export default function AssemblyGuide() {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const steps = [
    {
      id: 1,
      title: "Step 1: Install CPU on Motherboard",
      icon: <Cpu className="w-5 h-5 text-cyan-400" />,
      description: "Carefully open the CPU socket lever on your motherboard. Align the golden triangle indicator on the CPU with the socket notch and drop it gently without applying pressure.",
      tip: "⚠️ Warning: Never touch the bottom pins of the CPU or socket!"
    },
    {
      id: 2,
      title: "Step 2: Install RAM Sticks in Dual Channel",
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      description: "Push open the RAM slot latches. For 2 RAM sticks on a 4-slot motherboard, insert them into slots A2 and B2 (2nd and 4th slot from the left) until you hear a firm click.",
      tip: "💡 Click sound ensures the RAM is locked into place."
    },
    {
      id: 3,
      title: "Step 3: Mount M.2 NVMe SSD",
      icon: <HardDrive className="w-5 h-5 text-emerald-400" />,
      description: "Unscrew the M.2 standoff screw or heatsink cover. Insert the M.2 SSD at a 30-degree angle, press down gently, and tighten the mounting screw.",
      tip: "⚡ Don't forget to peel off the thermal pad plastic film if your motherboard has an M.2 heatsink!"
    },
    {
      id: 4,
      title: "Step 4: Install CPU Cooler & Thermal Paste",
      icon: <Layers className="w-5 h-5 text-teal-400" />,
      description: "Apply a pea-sized dot of thermal paste in the center of the CPU (skip if pre-applied). Screw down the cooler in a diagonal cross pattern for even pressure.",
      tip: "🔌 Plug the CPU fan cable into the header labeled 'CPU_FAN'."
    },
    {
      id: 5,
      title: "Step 5: Mount PSU & Install Motherboard in Cabinet",
      icon: <Box className="w-5 h-5 text-cyan-300" />,
      description: "Install the Power Supply (PSU) with the fan facing downwards. Align the motherboard onto the cabinet stand-offs and secure all mounting screws.",
      tip: "🔩 Make sure IO shield is snapped in before placing the motherboard!"
    },
    {
      id: 6,
      title: "Step 6: Install Graphics Card & Plug Cable Connections",
      icon: <Gamepad2 className="w-5 h-5 text-emerald-400" />,
      description: "Remove PCIe slot covers from cabinet. Snap the GPU into the top PCIe x16 slot. Plug in 24-pin motherboard power, 8-pin CPU power, and GPU PCIe power cables.",
      tip: "🖥️ Connect your monitor HDMI/DisplayPort cable directly into the GPU, NOT the motherboard!"
    }
  ];

  const toggleStep = (id: number) => {
    if (completedSteps.includes(id)) {
      setCompletedSteps(completedSteps.filter((s) => s !== id));
    } else {
      setCompletedSteps([...completedSteps, id]);
    }
  };

  const progressPercent = Math.round((completedSteps.length / steps.length) * 100);

  return (
    <div className="w-full neo-glass rounded-3xl p-6 sm:p-8 border border-cyan-500/30 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Wrench className="w-3.5 h-3.5 text-emerald-400" />
            Beginner DIY Assembly Guide
          </div>
          <h3 className="text-2xl font-black text-white">
            Step-by-Step <span className="text-gradient-neon">PC Building Checklist</span>
          </h3>
          <p className="text-xs text-cyan-200/60 mt-1">
            Follow this guide step-by-step to assemble your custom PC safely at home.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full sm:w-48 bg-cyan-950 p-3 rounded-2xl border border-cyan-500/20 text-center">
          <div className="flex justify-between text-xs text-cyan-200 font-bold mb-1">
            <span>Assembly Progress</span>
            <span className="text-emerald-400">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="space-y-4">
        {steps.map((step) => {
          const isDone = completedSteps.includes(step.id);
          return (
            <div
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start gap-4 ${
                isDone
                  ? "bg-emerald-950/40 border-emerald-500/40"
                  : "bg-cyan-950/30 border-cyan-500/20 hover:border-cyan-500/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                    isDone
                      ? "bg-emerald-500 border-emerald-400 text-slate-950 font-bold"
                      : "border-cyan-500/40 text-transparent hover:border-cyan-300"
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 ${isDone ? "text-slate-950" : "opacity-0"}`} />
                </button>
                <div className="p-2 rounded-xl bg-slate-950/80 border border-cyan-500/20">
                  {step.icon}
                </div>
              </div>

              <div className="flex-1 space-y-1">
                <h4 className={`text-base font-bold transition-colors ${isDone ? "text-emerald-300 line-through" : "text-white"}`}>
                  {step.title}
                </h4>
                <p className="text-xs text-cyan-200/70 leading-relaxed">
                  {step.description}
                </p>
                <div className="text-[11px] text-amber-300/80 font-medium pt-1">
                  {step.tip}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
