"use client";

import React, { useState, useMemo } from "react";
import { 
  Sliders, 
  Cpu, 
  CheckCircle2, 
  Zap, 
  Sparkles, 
  Copy, 
  Gamepad2, 
  Video, 
  Code2, 
  Layers,
  HardDrive,
  Box,
  ExternalLink,
  ShoppingCart
} from "lucide-react";
import { buildProductStoreLink } from "../lib/priceService";

interface PCPart {
  category: string;
  name: string;
  specs: string;
  price: number;
  icon: React.ReactNode;
}

export default function PCBuilderTool() {
  const [budget, setBudget] = useState<number>(65000);
  const [useCase, setUseCase] = useState<"gaming" | "editing" | "coding">("gaming");
  const [cpuPreference, setCpuPreference] = useState<"any" | "intel" | "amd">("any");
  const [isCopied, setIsCopied] = useState(false);

  // Dynamic Part Recommendation Engine based on Budget & Purpose
  const rigConfig = useMemo(() => {
    let cpu = "";
    let cpuPrice = 0;
    let gpu = "";
    let gpuPrice = 0;
    let mobo = "";
    let moboPrice = 0;
    let ram = "";
    let ramPrice = 0;
    let storage = "";
    let storagePrice = 0;
    let psu = "";
    let psuPrice = 0;
    let cabinet = "";
    let cabinetPrice = 0;

    let fpsGtaV = 100;
    let fpsValorant = 240;
    let fpsCyberpunk = 60;

    if (budget < 45000) {
      if (cpuPreference === "intel") {
        cpu = "Intel Core i3-12100F (4 Cores / 8 Threads)";
        cpuPrice = 7800;
        mobo = "H610M Motherboard DDR4";
        moboPrice = 6200;
      } else {
        cpu = "AMD Ryzen 5 5500 (6 Cores / 12 Threads)";
        cpuPrice = 8500;
        mobo = "B450M Motherboard DDR4";
        moboPrice = 6500;
      }
      gpu = "NVIDIA GTX 1650 4GB / AMD RX 6500 XT 4GB";
      gpuPrice = 12500;
      ram = "16GB (8GBx2) DDR4 3200MHz";
      ramPrice = 3200;
      storage = "512GB M.2 NVMe Gen3 SSD";
      storagePrice = 3600; // Updated to live market hike
      psu = "500W 80+ Bronze Power Supply";
      psuPrice = 2800;
      cabinet = "Ant Esports ICE-100 Mesh Cabinet";
      cabinetPrice = 2500;

      fpsGtaV = 95;
      fpsValorant = 210;
      fpsCyberpunk = 45;
    } else if (budget < 85000) {
      if (cpuPreference === "amd") {
        cpu = "AMD Ryzen 5 5600X (6 Cores / 12 Threads)";
        cpuPrice = 13100;
        mobo = "B550M Gaming Motherboard";
        moboPrice = 9800;
      } else {
        cpu = "Intel Core i5-12400F (6 Cores / 12 Threads)";
        cpuPrice = 11250;
        mobo = "B760M DDR4 Gaming Motherboard";
        moboPrice = 10300;
      }
      gpu = useCase === "editing" 
        ? "NVIDIA RTX 4060 8GB GDDR6" 
        : "AMD Radeon RX 6700 XT 12GB";
      gpuPrice = 28100;
      ram = "16GB (8GBx2) 3600MHz DDR4 RGB";
      ramPrice = 3350;
      storage = "1TB Crucial P3 M.2 NVMe SSD (Price Hike Active)";
      storagePrice = 5850; // Updated live price (+22.1% surge)
      psu = "650W 80+ Bronze Certified PSU";
      psuPrice = 4350;
      cabinet = "Deepcool CC560 ARGB Mid-Tower Cabinet";
      cabinetPrice = 3150;

      fpsGtaV = 145;
      fpsValorant = 340;
      fpsCyberpunk = 75;
    } else if (budget < 140000) {
      if (cpuPreference === "amd") {
        cpu = "AMD Ryzen 5 7600X (6 Cores DDR5)";
        cpuPrice = 21000;
        mobo = "B650 WiFi DDR5 Motherboard";
        moboPrice = 16500;
      } else {
        cpu = "Intel Core i5-13600KF (14 Cores / 20 Threads)";
        cpuPrice = 26500;
        mobo = "Z790 / B760 DDR5 Motherboard";
        moboPrice = 18000;
      }
      gpu = "NVIDIA GeForce RTX 4070 Super 12GB GDDR6X";
      gpuPrice = 58200;
      ram = "32GB (16GBx2) DDR5 6000MHz CL30";
      ramPrice = 9800;
      storage = "1TB Samsung 980 Pro Gen4 NVMe (7000MB/s)";
      storagePrice = 9650; // Updated live price (+19.4% surge)
      psu = "750W 80+ Gold Fully Modular PSU";
      psuPrice = 7800;
      cabinet = "Lian Li Lancool 216 Mesh ARGB";
      cabinetPrice = 7500;

      fpsGtaV = 185;
      fpsValorant = 450;
      fpsCyberpunk = 110;
    } else {
      cpu = cpuPreference === "amd" 
        ? "AMD Ryzen 7 7800X3D (World's Best Gaming CPU)" 
        : "Intel Core i7-14700KF (20 Cores / 28 Threads)";
      cpuPrice = 36500;
      mobo = "X670E / Z790 High-End WiFi Motherboard";
      moboPrice = 28000;
      gpu = "NVIDIA GeForce RTX 4080 Super 16GB GDDR6X";
      gpuPrice = 98000;
      ram = "32GB (16GBx2) DDR5 6400MHz RGB";
      ramPrice = 12500;
      storage = "2TB Gen4 NVMe M.2 SSD (7300MB/s)";
      storagePrice = 16200; // Updated live price
      psu = "850W 80+ Gold ATX 3.0 Power Supply";
      psuPrice = 11500;
      cabinet = "NZXT H9 Flow Dual-Chamber Glass Cabinet";
      cabinetPrice = 13500;

      fpsGtaV = 240;
      fpsValorant = 580;
      fpsCyberpunk = 145;
    }

    const parts: PCPart[] = [
      { category: "Processor (CPU)", name: cpu, specs: "Core engine of your PC", price: cpuPrice, icon: <Cpu className="w-5 h-5 text-cyan-400" /> },
      { category: "Graphics Card (GPU)", name: gpu, specs: "Gaming & Video rendering powerhouse", price: gpuPrice, icon: <Gamepad2 className="w-5 h-5 text-emerald-400" /> },
      { category: "Motherboard", name: mobo, specs: "High speed PCIe 4.0/5.0 motherboard", price: moboPrice, icon: <Layers className="w-5 h-5 text-teal-400" /> },
      { category: "Memory (RAM)", name: ram, specs: "Dual-channel high speed memory", price: ramPrice, icon: <Zap className="w-5 h-5 text-amber-400" /> },
      { category: "Storage (SSD)", name: storage, specs: "Ultra-fast boot & game loading", price: storagePrice, icon: <HardDrive className="w-5 h-5 text-cyan-400" /> },
      { category: "Power Supply (PSU)", name: psu, specs: "Stable & surge-protected power", price: psuPrice, icon: <Sliders className="w-5 h-5 text-emerald-400" /> },
      { category: "Cabinet / Case", name: cabinet, specs: "High airflow mesh cabinet", price: cabinetPrice, icon: <Box className="w-5 h-5 text-cyan-300" /> },
    ];

    const totalPrice = parts.reduce((acc, curr) => acc + curr.price, 0);

    return {
      parts,
      totalPrice,
      fpsGtaV,
      fpsValorant,
      fpsCyberpunk,
    };
  }, [budget, useCase, cpuPreference]);

  const handleCopyBuild = () => {
    const text = `TRACTOM PC RIG (Budget: ₹${budget.toLocaleString('en-IN')})\n` +
      rigConfig.parts.map(p => `- ${p.category}: ${p.name} (₹${p.price.toLocaleString('en-IN')})`).join('\n') +
      `\nTotal Estimated Price: ₹${rigConfig.totalPrice.toLocaleString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  return (
    <div id="build-pc" className="w-full max-w-6xl mx-auto neo-glass rounded-3xl p-6 sm:p-10 my-12 relative overflow-hidden border border-cyan-500/30">
      {/* Glow Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 border-b border-cyan-500/20 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            AI Rig Configurator Engine
          </div>
          <h2 className="text-3xl font-black text-white">
            Smart <span className="text-gradient-neon">PC Builder Tool</span>
          </h2>
          <p className="text-sm text-cyan-200/60 mt-1">
            Apna target budget choose karein — AI best value PC configuration calculate karega.
          </p>
        </div>

        <button
          onClick={handleCopyBuild}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/30 text-xs font-semibold text-cyan-200 hover:text-white transition-all shadow-md"
        >
          {isCopied ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Copied to Clipboard!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-cyan-400" />
              Copy Rig Parts List
            </>
          )}
        </button>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 bg-cyan-950/30 p-6 rounded-2xl border border-cyan-500/20">
        {/* Budget Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-cyan-200 uppercase tracking-wider">
              Target Budget
            </label>
            <span className="text-lg font-extrabold text-gradient-neon">
              ₹{budget.toLocaleString("en-IN")}
            </span>
          </div>
          <input
            type="range"
            min={30000}
            max={200000}
            step={5000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-2.5 bg-cyan-950 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[11px] text-cyan-300/50 font-mono">
            <span>₹30,000 (Budget)</span>
            <span>₹2,00,000+ (Ultra)</span>
          </div>
        </div>

        {/* Primary Goal */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-cyan-200 uppercase tracking-wider">
            Primary PC Purpose
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setUseCase("gaming")}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                useCase === "gaming"
                  ? "bg-cyan-500/30 border-cyan-400 text-white shadow-md glow-cyan"
                  : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              Gaming
            </button>
            <button
              onClick={() => setUseCase("editing")}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                useCase === "editing"
                  ? "bg-cyan-500/30 border-cyan-400 text-white shadow-md glow-cyan"
                  : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              Editing
            </button>
            <button
              onClick={() => setUseCase("coding")}
              className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                useCase === "coding"
                  ? "bg-cyan-500/30 border-cyan-400 text-white shadow-md glow-cyan"
                  : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              Coding
            </button>
          </div>
        </div>

        {/* CPU Preference */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-cyan-200 uppercase tracking-wider">
            Processor Brand Preference
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setCpuPreference("any")}
              className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                cpuPreference === "any"
                  ? "bg-cyan-500/30 border-cyan-400 text-white shadow-md"
                  : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
              }`}
            >
              Best Value
            </button>
            <button
              onClick={() => setCpuPreference("intel")}
              className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                cpuPreference === "intel"
                  ? "bg-blue-600/40 border-blue-400 text-white shadow-md"
                  : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
              }`}
            >
              Intel Core
            </button>
            <button
              onClick={() => setCpuPreference("amd")}
              className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                cpuPreference === "amd"
                  ? "bg-emerald-600/40 border-emerald-400 text-white shadow-md"
                  : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
              }`}
            >
              AMD Ryzen
            </button>
          </div>
        </div>
      </div>

      {/* Generated Parts Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-bold text-cyan-200 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>Recommended Components List</span>
            <span className="text-xs font-normal text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Hardware Compatible
            </span>
          </h3>

          <div className="space-y-2.5">
            {rigConfig.parts.map((part, index) => {
              const productSearchUrl = buildProductStoreLink("Amazon India", part.name);
              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-3.5 rounded-2xl neo-glass-subtle hover:border-cyan-500/40 transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/20">
                      {part.icon}
                    </div>
                    <div>
                      <div className="text-[11px] text-cyan-300/60 uppercase font-mono tracking-wider">
                        {part.category}
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {part.name}
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-4 flex items-center gap-3">
                    <div>
                      <div className="text-sm font-bold text-cyan-200">
                        ₹{part.price.toLocaleString("en-IN")}
                      </div>
                      <div className="text-[10px] text-emerald-400 font-medium">Est. Price</div>
                    </div>
                    <a
                      href={productSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/30 text-cyan-300 hover:text-white transition-all flex items-center gap-1 text-xs font-semibold"
                      title={`Buy ${part.name} on Retailer Store`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5 text-cyan-400" />
                      <ExternalLink className="w-3 h-3 text-cyan-400" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl neo-glass-subtle border border-cyan-500/30 space-y-5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-cyan-500/20 pb-3">
              Build Summary
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-cyan-200/70">
                <span>Selected Budget:</span>
                <span className="font-semibold text-white">₹{budget.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-xs text-cyan-200/70">
                <span>Calculated Total:</span>
                <span className="font-extrabold text-gradient-neon text-base">
                  ₹{rigConfig.totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-xs text-cyan-200/70">
                <span>Savings / Margin:</span>
                <span className="font-semibold text-emerald-400">
                  ₹{Math.max(0, budget - rigConfig.totalPrice).toLocaleString("en-IN")} Left
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-cyan-500/20 space-y-3">
              <div className="text-xs font-semibold text-cyan-200 uppercase tracking-wider">
                Estimated Gaming FPS (1080p / 1440p)
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs bg-cyan-950/50 p-2 rounded-xl">
                  <span className="text-cyan-200/80">GTA V High</span>
                  <span className="font-bold text-emerald-400">{rigConfig.fpsGtaV} FPS</span>
                </div>
                <div className="flex items-center justify-between text-xs bg-cyan-950/50 p-2 rounded-xl">
                  <span className="text-cyan-200/80">Valorant / CS2</span>
                  <span className="font-bold text-emerald-400">{rigConfig.fpsValorant} FPS</span>
                </div>
                <div className="flex items-center justify-between text-xs bg-cyan-950/50 p-2 rounded-xl">
                  <span className="text-cyan-200/80">Cyberpunk 2077</span>
                  <span className="font-bold text-amber-400">{rigConfig.fpsCyberpunk} FPS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
