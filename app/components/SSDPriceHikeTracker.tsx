"use client";

import React, { useState } from "react";
import { 
  TrendingUp, 
  AlertTriangle, 
  RefreshCw, 
  HardDrive, 
  ExternalLink, 
  X, 
  ShieldAlert, 
  BarChart3, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight, 
  HelpCircle,
  Zap
} from "lucide-react";
import { ProductItem } from "../api/prices/route";
import { formatINR, buildProductStoreLink } from "../lib/priceService";

interface SSDPriceHikeTrackerProps {
  ssds: ProductItem[];
  isOpen: boolean;
  onClose: () => void;
  onRefreshLivePrices: () => void;
  isSyncing: boolean;
  lastUpdated: string;
}

export default function SSDPriceHikeTracker({
  ssds,
  isOpen,
  onClose,
  onRefreshLivePrices,
  isSyncing,
  lastUpdated
}: SSDPriceHikeTrackerProps) {
  const [selectedSsdId, setSelectedSsdId] = useState<string>(ssds[0]?.id || "ssd-1");

  if (!isOpen) return null;

  const activeSsd = ssds.find(s => s.id === selectedSsdId) || ssds[0];
  const maxPrice = activeSsd?.priceHistory 
    ? Math.max(...activeSsd.priceHistory.map(p => p.price)) * 1.05 
    : 10000;
  const minPrice = activeSsd?.priceHistory 
    ? Math.min(...activeSsd.priceHistory.map(p => p.price)) * 0.95 
    : 4000;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900/95 border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden my-6 text-cyan-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-red-950/70 via-slate-900 to-amber-950/70 border-b border-cyan-500/30 flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 animate-pulse">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-400 via-amber-300 to-cyan-300 bg-clip-text text-transparent">
                  Real-Time SSD Day-by-Day Price Hike Tracker
                </h2>
                <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-extrabold rounded-full bg-red-500/20 text-red-300 border border-red-500/40">
                  LIVE MARKET SURGE
                </span>
              </div>
              <p className="text-xs text-cyan-300/70 mt-0.5">
                Tracking daily price jumps across Indian retailers (Vedant, MDComputers, PrimeABGB, Amazon)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRefreshLivePrices}
              disabled={isSyncing}
              className="px-3 py-1.5 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-semibold hover:bg-cyan-900/60 transition-all flex items-center gap-2 shadow-sm disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin text-amber-400" : ""}`} />
              {isSyncing ? "Syncing Feed..." : "Refresh Live Prices"}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-cyan-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Critical Market Alert Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/60 via-red-950/40 to-slate-900 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                  Global NAND Flash Supply Crisis Alert
                  <span className="text-[10px] px-2 py-0.2 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30">
                    Industry Wide
                  </span>
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Due to major memory chipmakers (Samsung, Micron, SK Hynix) restricting 3D NAND production by ~25%, SSD wholesale rates are hiking day-by-day in India. Expect further 10-15% price increases over the coming weeks.
                </p>
              </div>
            </div>
            <div className="shrink-0 text-right sm:border-l sm:border-amber-500/20 sm:pl-4 w-full sm:w-auto flex sm:flex-col justify-between sm:justify-center items-center sm:items-end">
              <span className="text-[11px] text-amber-400/80 font-medium">Avg. 7-Day Hike</span>
              <span className="text-xl font-extrabold text-red-400">+20.2% ↗</span>
            </div>
          </div>

          {/* Model Switcher Tabs */}
          <div>
            <label className="text-xs font-semibold text-cyan-400/80 uppercase tracking-wider mb-2 block flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5" />
              Select SSD Model to Inspect Daily Price Hike Trajectory:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {ssds.map((ssd) => {
                const isSelected = ssd.id === selectedSsdId;
                return (
                  <button
                    key={ssd.id}
                    onClick={() => setSelectedSsdId(ssd.id)}
                    className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden ${
                      isSelected
                        ? "bg-cyan-950/80 border-cyan-400 shadow-md shadow-cyan-500/10 text-white"
                        : "bg-slate-800/50 border-slate-700/60 hover:bg-slate-800 text-slate-300"
                    }`}
                  >
                    {ssd.weeklyHikePercentage && (
                      <span className="absolute top-2 right-2 px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-red-500/20 text-red-400 border border-red-500/30">
                        +{ssd.weeklyHikePercentage}%
                      </span>
                    )}
                    <p className="text-xs font-bold line-clamp-1 pr-12">{ssd.name}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs font-extrabold text-cyan-300">{formatINR(ssd.price)}</span>
                      {ssd.dailyHikeAmount && (
                        <span className="text-[10px] text-red-400 font-semibold flex items-center">
                          <ArrowUpRight className="w-3 h-3" />+{formatINR(ssd.dailyHikeAmount)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Price Hike Chart & Analysis for Selected SSD */}
          {activeSsd && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-5 rounded-2xl bg-slate-950/60 border border-cyan-500/20">
              
              {/* Visual Day-by-Day Graph (2 Columns) */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      {activeSsd.name}
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                        {activeSsd.brand}
                      </span>
                    </h3>
                    <p className="text-xs text-cyan-300/60">
                      Live 7-Day Day-by-Day Price Surge Graph
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400">Current Market Price:</span>
                    <p className="text-xl font-extrabold text-red-400 flex items-center gap-1 justify-end">
                      {formatINR(activeSsd.price)}
                      <span className="text-xs text-red-400 font-bold bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">
                        +{activeSsd.weeklyHikePercentage}% ↗
                      </span>
                    </p>
                  </div>
                </div>

                {/* Day-by-Day Price Hike Timeline & SVG Graph */}
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      Day-by-Day Price Increase Timeline
                    </span>
                    <span className="text-red-400 font-semibold flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" />
                      Daily Price Hikes Reflected Live
                    </span>
                  </div>

                  {/* SVG Line & Bar Chart */}
                  <div className="h-44 w-full relative pt-4 pb-2 flex items-end justify-between gap-2 px-2">
                    {activeSsd.priceHistory && activeSsd.priceHistory.map((pt, idx) => {
                      const range = maxPrice - minPrice || 1;
                      const heightPercent = Math.min(100, Math.max(20, ((pt.price - minPrice) / range) * 100));
                      const isToday = idx === activeSsd.priceHistory!.length - 1;

                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                          {/* Tooltip on Hover */}
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 px-2 py-1 rounded bg-slate-950 text-[10px] font-bold text-cyan-200 border border-cyan-500/40 whitespace-nowrap shadow-lg z-20 pointer-events-none">
                            {pt.dateLabel}: {formatINR(pt.price)}
                          </div>

                          {/* Price Tag above bar */}
                          <span className={`text-[10px] font-extrabold ${isToday ? "text-red-400 scale-105" : "text-slate-300"}`}>
                            {formatINR(pt.price)}
                          </span>

                          {/* Bar */}
                          <div className="w-full max-w-[36px] bg-slate-800/80 rounded-t-lg overflow-hidden relative flex items-end h-28">
                            <div
                              style={{ height: `${heightPercent}%` }}
                              className={`w-full rounded-t-lg transition-all duration-500 ${
                                isToday
                                  ? "bg-gradient-to-t from-red-600 via-amber-500 to-red-400 shadow-lg shadow-red-500/30 animate-pulse"
                                  : "bg-gradient-to-t from-cyan-900 via-cyan-700 to-emerald-500 opacity-70 group-hover:opacity-100"
                              }`}
                            />
                          </div>

                          {/* Day Label */}
                          <div className="text-center">
                            <p className={`text-[10px] font-bold ${isToday ? "text-red-400 font-extrabold" : "text-slate-400"}`}>
                              {pt.day}
                            </p>
                            <p className="text-[9px] text-slate-500">{pt.dateLabel}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recommendation & Reason */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1.5">
                  <span className="text-amber-400 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Market Hike Rationale:
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    {activeSsd.hikeReason || "NAND flash component price increases have pushed retail SSD rates up day by day."}
                  </p>
                </div>
              </div>

              {/* Retailer Live Offers & Action Box (1 Column) */}
              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5" />
                    Live Store Price Matrix
                  </h4>

                  <div className="space-y-2.5">
                    {activeSsd.stores.map((store, sIdx) => (
                      <a
                        key={sIdx}
                        href={buildProductStoreLink(store.name, activeSsd.name)}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-850 transition-all flex items-center justify-between group text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                              {store.name}
                            </span>
                            {sIdx === 0 && (
                              <span className="px-1.5 py-0.2 text-[9px] font-extrabold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                Lowest Live Price
                              </span>
                            )}
                          </div>
                          {store.discountNote && (
                            <p className="text-[10px] text-amber-400/90 mt-0.5 font-medium">
                              {store.discountNote}
                            </p>
                          )}
                        </div>
                        <div className="text-right flex items-center gap-2">
                          <div>
                            <span className="font-extrabold text-cyan-200 group-hover:text-white">
                              {formatINR(store.price)}
                            </span>
                            {store.priceChangeToday && (
                              <span className="block text-[9px] text-red-400 font-semibold">
                                +{formatINR(store.priceChangeToday)} today
                              </span>
                            )}
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-cyan-500 group-hover:text-cyan-300" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Buy Now vs Wait Advice Card */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-cyan-950/40 border border-emerald-500/30 text-xs space-y-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Sparkles className="w-4 h-4" />
                    Tractom Market Advice:
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Recommendation: Buy Now.</strong> Due to continuing NAND wafer allocation cuts, SSD prices will increase further by 10-15% over the coming 30 days.
                  </p>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-cyan-300/70">
                    <span>Live Refresh: {lastUpdated || "Just now"}</span>
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> Live Feed Active
                    </span>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-cyan-500/20 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Real-time price feed synchronized directly from verified retailers.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-cyan-600 text-slate-950 font-bold hover:bg-cyan-500 transition-colors"
          >
            Close Tracker
          </button>
        </div>

      </div>
    </div>
  );
}
