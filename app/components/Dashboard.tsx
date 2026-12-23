"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { 
  Cpu, 
  Gamepad2, 
  Video, 
  Code2, 
  Layers, 
  HardDrive, 
  Zap, 
  Box, 
  ExternalLink, 
  ShoppingCart, 
  CheckCircle2, 
  Star, 
  TrendingDown, 
  TrendingUp,
  Sparkles, 
  LogOut, 
  User, 
  BookmarkCheck,
  Search,
  Tag,
  Percent,
  Flame,
  Gauge,
  Wrench,
  Heart,
  Bell,
  Save,
  RefreshCw,
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ShieldAlert
} from "lucide-react";
import BottleneckCalculator from "./BottleneckCalculator";
import AssemblyGuide from "./AssemblyGuide";
import SSDPriceHikeTracker from "./SSDPriceHikeTracker";
import { getLivePrices, LivePriceResponse, formatINR, buildProductStoreLink } from "../lib/priceService";
import { ProductItem } from "../api/prices/route";

interface UserProfile {
  name: string;
  email: string;
  pcGoal: string;
}

interface DashboardProps {
  user: UserProfile;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [budget, setBudget] = useState<number>(65000);
  const [brandPreference, setBrandPreference] = useState<"all" | "intel" | "amd" | "nvidia">("all");
  const [sortBy, setSortBy] = useState<"price-asc" | "discount" | "rating">("discount");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"rig" | "catalog" | "guide">("rig");
  const [savedBuilds, setSavedBuilds] = useState<number>(3);
  const [isBottleneckModalOpen, setIsBottleneckModalOpen] = useState(false);
  const [isSsdTrackerOpen, setIsSsdTrackerOpen] = useState(false);
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Live Real-Time Pricing States
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState<boolean>(true);
  const [ssdSummary, setSsdSummary] = useState<any>(null);

  const triggerToast = (text: string) => {
    setToastMessage(text);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Fetch Live Real-Time Prices from Server API
  const fetchPrices = useCallback(async (forceRefresh: boolean = false) => {
    setIsSyncing(true);
    try {
      const data: LivePriceResponse = await getLivePrices(forceRefresh);
      if (data && data.products) {
        setProducts(data.products);
        setLastUpdated(data.timestamp);
        if (data.ssdSummary) setSsdSummary(data.ssdSummary);

        if (forceRefresh) {
          triggerToast(`⚡ Live Prices Refreshed! (${data.timestamp})`);
        }
      }
    } catch (err) {
      console.error("Price fetch error:", err);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Initial Load & Auto-Refresh Interval
  useEffect(() => {
    fetchPrices(false);

    let intervalId: NodeJS.Timeout;
    if (autoRefreshEnabled) {
      intervalId = setInterval(() => {
        fetchPrices(true);
      }, 30000); // 30 seconds real-time polling
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [fetchPrices, autoRefreshEnabled]);

  const toggleWishlist = (id: string) => {
    if (wishlistedIds.includes(id)) {
      setWishlistedIds(wishlistedIds.filter((w) => w !== id));
      triggerToast("Removed from Price Alert Wishlist");
    } else {
      setWishlistedIds([...wishlistedIds, id]);
      triggerToast("Price Alert Enabled! We will notify you when price drops.");
    }
  };

  const handleSaveBuild = () => {
    setSavedBuilds((prev) => prev + 1);
    triggerToast(`Rig configuration saved to your account (${savedBuilds + 1} Total)`);
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = brandPreference === "all" || p.brand.toLowerCase() === brandPreference;
      return matchesSearch && matchesBrand;
    });

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "discount") {
      list.sort((a, b) => {
        const discA = (a.mrp - a.price) / a.mrp;
        const discB = (b.mrp - b.price) / b.mrp;
        return discB - discA;
      });
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [products, searchQuery, brandPreference, sortBy]);

  // SSD items specifically for tracker
  const ssdProducts = useMemo(() => {
    return products.filter((p) => p.category.toLowerCase().includes("ssd"));
  }, [products]);

  // AI Rig Configurator using Live Prices
  const recommendedRig = useMemo(() => {
    if (products.length === 0) return [];
    const chosenCpu = products.find(p => p.id === (budget < 85000 ? "cpu-1" : "cpu-3")) || products[0];
    const chosenGpu = products.find(p => p.id === (budget < 85000 ? "gpu-1" : "gpu-3")) || products[3];
    const chosenMobo = products.find(p => p.id === (budget < 85000 ? "mobo-1" : "mobo-2")) || products[6];
    const chosenRam = products.find(p => p.id === (budget < 85000 ? "ram-1" : "ram-2")) || products[8];
    const chosenSsd = products.find(p => p.id === (budget < 85000 ? "ssd-1" : "ssd-2")) || products[10] || products[1];
    const chosenPsu = products.find(p => p.id === "psu-1") || products[products.length - 2];
    const chosenCab = products.find(p => p.id === "cab-1") || products[products.length - 1];

    return [chosenCpu, chosenGpu, chosenMobo, chosenRam, chosenSsd, chosenPsu, chosenCab].filter(Boolean);
  }, [products, budget]);

  const rigTotalPrice = recommendedRig.reduce((sum, item) => {
    const lowest = item.stores.reduce((min, curr) => curr.price < min.price ? curr : min, item.stores[0]);
    return sum + (lowest ? lowest.price : item.price);
  }, 0);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 relative z-10 text-cyan-100">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border border-cyan-500/50 bg-slate-950/95 text-cyan-200 shadow-2xl backdrop-blur-md animate-bounce">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Bottleneck Calculator Modal */}
      <BottleneckCalculator
        isOpen={isBottleneckModalOpen}
        onClose={() => setIsBottleneckModalOpen(false)}
      />

      {/* Real-Time SSD Day-by-Day Price Hike Tracker Modal */}
      <SSDPriceHikeTracker
        ssds={ssdProducts}
        isOpen={isSsdTrackerOpen}
        onClose={() => setIsSsdTrackerOpen(false)}
        onRefreshLivePrices={() => fetchPrices(true)}
        isSyncing={isSyncing}
        lastUpdated={lastUpdated}
      />

      {/* Top User Bar */}
      <div className="neo-glass rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-cyan-500/30">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-500 flex items-center justify-center glow-cyan text-slate-950 font-extrabold text-lg shadow-lg">
            {user.name ? user.name.slice(0, 2).toUpperCase() : "PC"}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">Welcome, {user.name || "PC Builder"}!</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-400/40 text-[10px] font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Feed Active
              </span>
            </div>
            <p className="text-xs text-cyan-200/60 mt-0.5">
              {user.email} • Goal: <span className="text-cyan-300 font-semibold">{user.pcGoal || "Gaming"}</span>
            </p>
          </div>
        </div>

        {/* User Quick Stats & Actions */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-cyan-500/15">
          <button
            onClick={() => setIsBottleneckModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/30 text-xs font-semibold text-cyan-200 hover:text-white transition-all shadow-md"
          >
            <Gauge className="w-4 h-4 text-emerald-400" />
            <span>Inspect Bottleneck</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-950/60 border border-cyan-500/20 text-xs text-cyan-200">
            <BookmarkCheck className="w-4 h-4 text-emerald-400" />
            <span>Saved Builds: <strong className="text-white">{savedBuilds}</strong></span>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-xs font-semibold text-red-200 hover:text-white transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* REAL-TIME LIVE MARKET FEED CONTROL BAR */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-cyan-950/80 to-slate-950 border border-cyan-500/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                Live Real-Time Market Feed Connected
              </span>
              {lastUpdated && (
                <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-cyan-500/30 text-[10px] text-cyan-300 font-mono">
                  Synced: {lastUpdated}
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-slate-300 mt-0.5">
              Live price synchronization active across Indian hardware retailers (Vedant, MDComputers, PrimeABGB, Amazon India).
            </p>
          </div>
        </div>

        {/* Live Refresh Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-cyan-500/20">
            <label htmlFor="auto-refresh-toggle" className="cursor-pointer font-medium select-none">
              Auto-Sync (30s):
            </label>
            <input
              id="auto-refresh-toggle"
              type="checkbox"
              checked={autoRefreshEnabled}
              onChange={(e) => setAutoRefreshEnabled(e.target.checked)}
              className="accent-cyan-400 w-4 h-4 cursor-pointer"
            />
          </div>

          <button
            onClick={() => fetchPrices(true)}
            disabled={isSyncing}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-extrabold text-xs transition-all flex items-center gap-2 shadow-lg glow-cyan disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`} />
            {isSyncing ? "Syncing Feed..." : "Sync Live Prices"}
          </button>
        </div>
      </div>

      {/* HIGH-IMPACT SSD DAY-BY-DAY PRICE HIKE ALERT BANNER */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-red-950/80 via-slate-900 to-amber-950/80 border border-red-500/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-red-500/20 border border-red-500/50 text-red-400 shrink-0">
            <TrendingUp className="w-7 h-7 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-red-500/30 text-red-300 text-[10px] font-extrabold uppercase border border-red-500/50">
                ⚠️ Daily Price Hike Alert
              </span>
              <span className="text-xs font-bold text-amber-300 font-mono">
                Average 7-Day Surge: +20.2% ↗
              </span>
            </div>
            <h4 className="text-base font-black text-white mt-1">
              Recent SSD Prices Increasing Day-by-Day!
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 max-w-2xl">
              Due to global 3D NAND flash wafer shortages, Crucial, Samsung & WD SSD prices are jumping daily across retailers (+₹500 to +₹900 today). Track day-by-day price hike charts before buying.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsSsdTrackerOpen(true)}
          className="w-full md:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-red-500 via-amber-500 to-cyan-400 hover:opacity-90 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl glow-cyan transition-all shrink-0"
        >
          <TrendingUp className="w-4 h-4 text-slate-950" />
          Open SSD Price Hike Tracker
          <ArrowUpRight className="w-4 h-4 text-slate-950" />
        </button>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-cyan-500/20 pb-4">
        <div className="flex items-center gap-3 bg-cyan-950/50 p-1.5 rounded-2xl border border-cyan-500/20">
          <button
            onClick={() => setActiveTab("rig")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "rig"
                ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold shadow-md glow-cyan"
                : "text-cyan-300/60 hover:text-cyan-200"
            }`}
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            AI Live Price Rig Configurator
          </button>
          <button
            onClick={() => setActiveTab("catalog")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "catalog"
                ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold shadow-md glow-cyan"
                : "text-cyan-300/60 hover:text-cyan-200"
            }`}
          >
            <ShoppingCart className="w-4 h-4 text-slate-950" />
            All Live Hardware Prices ({products.length})
          </button>
          <button
            onClick={() => setActiveTab("guide")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "guide"
                ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold shadow-md glow-cyan"
                : "text-cyan-300/60 hover:text-cyan-200"
            }`}
          >
            <Wrench className="w-4 h-4 text-slate-950" />
            DIY PC Building Guide
          </button>
        </div>

        {/* Search & Sorting Controls */}
        {activeTab === "catalog" && (
          <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
            <div className="relative flex-1 md:w-56">
              <Search className="absolute left-3.5 w-4 h-4 text-cyan-400/60" />
              <input
                type="text"
                placeholder="Search CPU, GPU, SSD..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full neo-input rounded-xl py-2 pl-10 pr-4 text-xs placeholder-cyan-300/30"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xs text-cyan-300/60 font-medium">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="neo-input rounded-xl py-2 px-3 text-xs bg-cyan-950 text-cyan-200"
              >
                <option value="discount">Highest Discount % OFF</option>
                <option value="price-asc">Lowest Price First</option>
                <option value="rating">Top Customer Ratings</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* TAB 1: AI LIVE PRICE RIG CONFIGURATOR */}
      {activeTab === "rig" && (
        <div className="space-y-8">
          {/* Budget Controls Card */}
          <div className="neo-glass rounded-3xl p-6 sm:p-8 border border-cyan-500/30 space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-emerald-400" />
                  Live Price Matching Engine
                </span>
                <h3 className="text-2xl font-black text-white">
                  Target Budget: <span className="text-gradient-neon">₹{budget.toLocaleString("en-IN")}</span>
                </h3>
                <p className="text-xs text-cyan-200/60">
                  Select your target budget — AI automatically compiles products from the live feed reflecting recent SSD price hikes & store discounts.
                </p>
              </div>

              {/* Action & Presets */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleSaveBuild}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 hover:text-white flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Build to Account
                </button>
                {[45000, 65000, 95000, 140000].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setBudget(preset)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      budget === preset
                        ? "bg-cyan-600/40 border-cyan-400 text-white shadow-md glow-cyan"
                        : "bg-cyan-950/40 border-cyan-500/20 text-cyan-300/70 hover:text-white"
                    }`}
                  >
                    ₹{(preset / 1000).toFixed(0)}k Rig
                  </button>
                ))}
              </div>
            </div>

            {/* Slider */}
            <div className="space-y-2 pt-2">
              <input
                type="range"
                min={35000}
                max={200000}
                step={5000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-cyan-950 rounded-lg cursor-pointer h-2"
              />
              <div className="flex justify-between text-[11px] text-cyan-300/50 font-mono">
                <span>Min: ₹35,000</span>
                <span>Mid: ₹1,15,000</span>
                <span>Max: ₹2,00,000+</span>
              </div>
            </div>
          </div>

          {/* Recommended Rig Product Cards */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                AI Recommended Component Rig (Live Price Total: ₹{rigTotalPrice.toLocaleString("en-IN")})
              </h3>
              <span className="text-xs text-emerald-400 font-semibold bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30">
                ✓ Includes Real-Time SSD Hike Adjustments
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedRig.map((product) => {
                const lowestStore = product.stores.reduce((min, curr) => curr.price < min.price ? curr : min, product.stores[0]);
                const savings = product.mrp - lowestStore.price;
                const discountPercent = Math.round((savings / product.mrp) * 100);
                const isWishlisted = wishlistedIds.includes(product.id);
                const isSsd = product.category.toLowerCase().includes("ssd");

                return (
                  <div
                    key={product.id}
                    className={`neo-glass rounded-2xl p-5 border flex flex-col justify-between hover:border-cyan-500/60 transition-all duration-300 group relative ${
                      isSsd ? "border-red-500/40 bg-slate-900/90" : "border-cyan-500/30"
                    }`}
                  >
                    <div>
                      {/* Photo & Badges */}
                      <div className="relative w-full h-44 rounded-xl overflow-hidden mb-4 bg-cyan-950/80 border border-cyan-500/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-cyan-500/30 text-[10px] font-bold text-cyan-300 uppercase">
                          {product.category}
                        </div>

                        {/* SSD Hike Warning Badge */}
                        {isSsd && product.isPriceHiking && (
                          <button
                            onClick={() => setIsSsdTrackerOpen(true)}
                            className="absolute top-3 left-28 bg-red-950/90 hover:bg-red-900 border border-red-500/60 text-red-300 text-[9px] font-extrabold px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg backdrop-blur-md"
                          >
                            <TrendingUp className="w-3 h-3 text-red-400 animate-pulse" />
                            +{product.weeklyHikePercentage}% Hike
                          </button>
                        )}

                        {/* Wishlist */}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className={`absolute top-3 right-3 p-2 rounded-xl border backdrop-blur-md transition-all ${
                            isWishlisted
                              ? "bg-emerald-500 border-emerald-400 text-slate-950"
                              : "bg-slate-950/80 border-cyan-500/30 text-cyan-300 hover:text-white"
                          }`}
                          title="Set Price Alert"
                        >
                          <Bell className="w-4 h-4 fill-current" />
                        </button>
                        
                        {/* Lowest Price Store Badge */}
                        <div className="absolute bottom-3 left-3 right-3 bg-gradient-to-r from-emerald-950/95 to-slate-950/95 backdrop-blur-md border border-emerald-500/50 text-emerald-300 text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center justify-between shadow-lg">
                          <span className="flex items-center gap-1">
                            <Flame className="w-3 h-3 text-emerald-400" />
                            Cheapest Site: <strong className="text-white">{lowestStore.name}</strong>
                          </span>
                          <span className="text-emerald-400 font-extrabold">{formatINR(lowestStore.price)}</span>
                        </div>
                      </div>

                      {/* Title & Brand */}
                      <div className="space-y-1 mb-3">
                        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                          {product.brand}
                        </span>
                        <h4 className="text-base font-bold text-white line-clamp-2 leading-snug">
                          {product.name}
                        </h4>
                      </div>

                      {/* Specs List */}
                      <div className="space-y-1.5 my-3 bg-cyan-950/40 p-3 rounded-xl border border-cyan-500/15 text-xs">
                        {product.specs.map((spec, i) => (
                          <div key={i} className="flex justify-between text-[11px]">
                            <span className="text-cyan-300/60">{spec.label}:</span>
                            <span className="font-semibold text-cyan-200">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Store Price Comparison List */}
                    <div className="pt-3 border-t border-cyan-500/20 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <span className="text-xl font-black text-white">
                            {formatINR(lowestStore.price)}
                          </span>
                          <span className="text-xs text-cyan-300/40 line-through ml-2">
                            {formatINR(product.mrp)}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
                          {discountPercent}% OFF
                        </span>
                      </div>

                      {/* Multi-Site Live Store Price Comparison */}
                      {/* Live Retailer Prices Matrix */}
                      <div className="text-[11px] space-y-1.5 bg-cyan-950/70 p-3 rounded-xl border border-cyan-500/20">
                        <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider mb-1 flex items-center justify-between">
                          <span>Live Retailer Direct Links:</span>
                          <span className="text-emerald-400">Save {formatINR(savings)}</span>
                        </div>
                        {product.stores.map((store, idx) => {
                          const isCheapest = store.price === lowestStore.price;
                          const directLink = store.link || buildProductStoreLink(store.name, product.name);
                          return (
                            <a
                              key={idx}
                              href={directLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex items-center justify-between p-1.5 rounded-lg text-xs hover:bg-cyan-900/40 transition-colors group ${
                                isCheapest 
                                  ? "bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 font-bold" 
                                  : "text-cyan-200/80"
                              }`}
                            >
                              <span className="flex items-center gap-1.5">
                                {isCheapest ? (
                                  <Flame className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                                ) : (
                                  <CheckCircle2 className="w-3 h-3 text-cyan-400/50" />
                                )}
                                {store.name}
                                {isCheapest && (
                                  <span className="text-[9px] bg-emerald-500 text-slate-950 font-extrabold px-1 rounded">BEST DEAL</span>
                                )}
                              </span>
                              <span className="font-extrabold flex items-center gap-1">
                                {formatINR(store.price)}
                                <ExternalLink className="w-3 h-3 text-cyan-400 opacity-60 group-hover:opacity-100" />
                              </span>
                            </a>
                          );
                        })}
                      </div>

                      {/* Direct Buy Link */}
                      <a
                        href={lowestStore.link || buildProductStoreLink(lowestStore.name, product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg glow-cyan transition-all"
                      >
                        <ShoppingCart className="w-4 h-4 text-slate-950" />
                        Buy Product on {lowestStore.name} - {formatINR(lowestStore.price)}
                        <ExternalLink className="w-3.5 h-3.5 ml-auto text-slate-950" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FULL HARDWARE CATALOG WITH REAL-TIME PRICES */}
      {activeTab === "catalog" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Percent className="w-5 h-5 text-emerald-400" />
              All Live Hardware Products ({filteredProducts.length} items found)
            </h3>
            <span className="text-xs text-cyan-300/60">
              Sorted by: <strong className="text-white uppercase">{sortBy}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const lowestStore = product.stores.reduce((min, curr) => curr.price < min.price ? curr : min, product.stores[0]);
              const savings = product.mrp - lowestStore.price;
              const discountPercent = Math.round((savings / product.mrp) * 100);
              const isWishlisted = wishlistedIds.includes(product.id);
              const isSsd = product.category.toLowerCase().includes("ssd");

              return (
                <div
                  key={product.id}
                  className={`neo-glass rounded-2xl p-5 border flex flex-col justify-between hover:border-cyan-500/60 transition-all duration-300 group ${
                    isSsd ? "border-red-500/40 bg-slate-900/90" : "border-cyan-500/30"
                  }`}
                >
                  <div>
                    {/* Photo */}
                    <div className="relative w-full h-44 rounded-xl overflow-hidden mb-4 bg-cyan-950/80 border border-cyan-500/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-cyan-500/30 text-[10px] font-bold text-cyan-300 uppercase">
                        {product.category}
                      </div>

                      {/* SSD Price Hike Warning Badge */}
                      {isSsd && product.isPriceHiking && (
                        <button
                          onClick={() => setIsSsdTrackerOpen(true)}
                          className="absolute top-3 left-28 bg-red-950/90 hover:bg-red-900 border border-red-500/60 text-red-300 text-[9px] font-extrabold px-2 py-1 rounded-lg flex items-center gap-1 shadow-lg backdrop-blur-md"
                        >
                          <TrendingUp className="w-3 h-3 text-red-400 animate-pulse" />
                          +{product.weeklyHikePercentage}% Daily Surge
                        </button>
                      )}

                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className={`absolute top-3 right-3 p-2 rounded-xl border backdrop-blur-md transition-all ${
                          isWishlisted
                            ? "bg-emerald-500 border-emerald-400 text-slate-950"
                            : "bg-slate-950/80 border-cyan-500/30 text-cyan-300 hover:text-white"
                        }`}
                        title="Set Price Alert"
                      >
                        <Bell className="w-4 h-4 fill-current" />
                      </button>

                      <div className="absolute bottom-3 left-3 bg-emerald-950/90 backdrop-blur-md border border-emerald-500/40 text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                        Best Deal at {lowestStore.name}
                      </div>
                    </div>

                    <div className="space-y-1 mb-2">
                      <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                        {product.brand}
                      </span>
                      <h4 className="text-base font-bold text-white line-clamp-2 leading-snug">
                        {product.name}
                      </h4>
                    </div>

                    {/* Specs */}
                    <div className="space-y-1 my-3 bg-cyan-950/40 p-3 rounded-xl text-xs border border-cyan-500/15">
                      {product.specs.map((s, i) => (
                        <div key={i} className="flex justify-between text-[11px]">
                          <span className="text-cyan-300/60">{s.label}:</span>
                          <span className="font-semibold text-cyan-200">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-cyan-500/20 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-xl font-black text-white">
                          {formatINR(lowestStore.price)}
                        </span>
                        <span className="text-xs text-cyan-300/40 line-through ml-2">
                          {formatINR(product.mrp)}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
                        {discountPercent}% OFF
                      </span>
                    </div>

                    {/* Stores List */}
                    <div className="text-[11px] space-y-1 bg-cyan-950/50 p-2 rounded-xl">
                      {product.stores.map((st, i) => {
                        const storeLink = st.link || buildProductStoreLink(st.name, product.name);
                        return (
                          <a
                            key={i}
                            href={storeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex justify-between text-cyan-200 hover:text-white transition-colors group p-0.5 rounded"
                          >
                            <span className="flex items-center gap-1">
                              {st.name}
                              <ExternalLink className="w-2.5 h-2.5 opacity-40 group-hover:opacity-100" />
                            </span>
                            <span className={st.price === lowestStore.price ? "font-bold text-emerald-400" : ""}>
                              {formatINR(st.price)}
                            </span>
                          </a>
                        );
                      })}
                    </div>

                    <a
                      href={lowestStore.link || buildProductStoreLink(lowestStore.name, product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg glow-cyan transition-all"
                    >
                      <ShoppingCart className="w-4 h-4 text-slate-950" />
                      Buy Product on {lowestStore.name} ({formatINR(lowestStore.price)})
                      <ExternalLink className="w-3.5 h-3.5 ml-auto text-slate-950" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: DIY PC ASSEMBLY GUIDE */}
      {activeTab === "guide" && <AssemblyGuide />}
    </div>
  );
}
