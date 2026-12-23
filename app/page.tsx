"use client";

import React, { useState } from "react";
import Header from "./components/Header";
import LoginCard from "./components/LoginCard";
import BrandShowcase from "./components/BrandShowcase";
import PCBuilderTool from "./components/PCBuilderTool";
import Dashboard from "./components/Dashboard";

export default function Home() {
  const [user, setUser] = useState<{ name: string; email: string; pcGoal: string } | null>(null);
  const [viewMode, setViewMode] = useState<"auth" | "dashboard">("auth");

  const handleLoginSuccess = (userData: { name: string; email: string; pcGoal: string }) => {
    setUser(userData);
    setViewMode("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setViewMode("auth");
  };

  return (
    <div className="min-h-screen w-full relative bg-[#040711] text-cyan-100 flex flex-col justify-between overflow-hidden selection:bg-cyan-500 selection:text-slate-950">
      {/* Dynamic Cyber Grid Background */}
      <div className="absolute inset-0 bg-cyber-grid opacity-70 pointer-events-none z-0"></div>

      {/* Floating Animated Ambient Cyber Glow Orbs */}
      <div className="absolute top-[-10%] left-[15%] w-[500px] h-[500px] rounded-full bg-cyan-600/20 blur-[120px] pointer-events-none animate-pulse-glow z-0"></div>
      <div className="absolute bottom-[-15%] right-[10%] w-[600px] h-[600px] rounded-full bg-emerald-600/20 blur-[140px] pointer-events-none animate-float-1 z-0"></div>
      <div className="absolute top-[35%] right-[25%] w-[350px] h-[350px] rounded-full bg-teal-600/15 blur-[100px] pointer-events-none animate-float-2 z-0"></div>

      {/* Top Header */}
      <Header />

      {/* Quick View Switcher Banner */}
      <div className="w-full max-w-7xl mx-auto px-6 py-2 relative z-20 flex justify-end">
        <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-xs shadow-md">
          <button
            onClick={() => setViewMode("auth")}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              viewMode === "auth" ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold shadow-sm" : "text-cyan-300/70 hover:text-white"
            }`}
          >
            Auth / Login Screen
          </button>
          <button
            onClick={() => {
              if (!user) {
                setUser({ name: "Rathva Devraj", email: "devraj@pcbuilder.com", pcGoal: "Gaming" });
              }
              setViewMode("dashboard");
            }}
            className={`px-3 py-1 rounded-lg font-semibold transition-all ${
              viewMode === "dashboard" ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-bold shadow-sm" : "text-cyan-300/70 hover:text-white"
            }`}
          >
            Post-Login Products Dashboard
          </button>
        </div>
      </div>

      {/* VIEW 1: AUTH SCREEN */}
      {viewMode === "auth" && (
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex-1 flex flex-col items-center justify-center relative z-10 space-y-12">
          <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-10 xl:gap-16">
            {/* Interactive Login & Registration Card */}
            <LoginCard onLoginSuccess={handleLoginSuccess} />

            {/* Desktop Brand Feature Showcase */}
            <BrandShowcase />
          </div>

          {/* Interactive Smart PC Builder Engine */}
          <PCBuilderTool />
        </main>
      )}

      {/* VIEW 2: POST-LOGIN FULL PRODUCTS DASHBOARD */}
      {viewMode === "dashboard" && (
        <main className="w-full relative z-10 flex-1">
          <Dashboard
            user={user || { name: "Rathva Devraj", email: "devraj@pcbuilder.com", pcGoal: "Gaming" }}
            onLogout={handleLogout}
          />
        </main>
      )}

      {/* Modern Footer */}
      <footer className="w-full max-w-7xl mx-auto py-6 px-6 relative z-10 flex flex-col sm:flex-row items-center justify-between text-xs text-cyan-300/50 gap-4 border-t border-cyan-500/10 mt-8">
        <div>
          © {new Date().getFullYear()} Tractom Rig Matrix Inc. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <a href="#build-pc" className="hover:text-cyan-300 transition-colors">PC Configurator</a>
          <a href="#" className="hover:text-cyan-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-300 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-cyan-300 transition-colors">Contact Support</a>
        </div>
      </footer>
    </div>
  );
}
