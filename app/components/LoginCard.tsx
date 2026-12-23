"use client";

import React, { useState } from "react";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  Gamepad2,
  Monitor,
  Code
} from "lucide-react";

interface LoginCardProps {
  onLoginSuccess?: (user: { name: string; email: string; pcGoal: string }) => void;
}

export default function LoginCard({ onLoginSuccess }: LoginCardProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  
  // Forgot Password modal state
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  // Form inputs state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    pcGoal: "Gaming"
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showNotification = (type: "success" | "error", text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      showNotification("error", "Kripya sabhi zaroori field bharein!");
      return;
    }

    if (mode === "register") {
      if (!formData.name) {
        showNotification("error", "Kripya apna naam likhein.");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        showNotification("error", "Passwords match nahi kar rahe!");
        return;
      }
    }

    setIsLoading(true);

    // Simulate backend auth request
    setTimeout(() => {
      setIsLoading(false);
      const userName = formData.name || formData.email.split("@")[0];
      if (mode === "login") {
        showNotification("success", "Welcome back! Saved PC builds loaded.");
      } else {
        showNotification("success", `Account created! Ready to build your ${formData.pcGoal} PC.`);
      }

      if (onLoginSuccess) {
        onLoginSuccess({
          name: userName,
          email: formData.email,
          pcGoal: formData.pcGoal
        });
      }
    }, 1100);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
    setTimeout(() => {
      setForgotSent(false);
      setIsForgotModalOpen(false);
      setForgotEmail("");
      showNotification("success", `Reset email sent to: ${forgotEmail}`);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md relative">
      {/* Toast Alert Notification */}
      {toastMessage && (
        <div 
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border backdrop-blur-md shadow-2xl transition-all animate-bounce ${
            toastMessage.type === "success" 
              ? "bg-slate-950/95 border-emerald-500/60 text-emerald-200 shadow-emerald-500/20" 
              : "bg-slate-950/95 border-red-500/60 text-red-200 shadow-red-500/20"
          }`}
        >
          {toastMessage.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400" />
          )}
          <span className="text-sm font-medium">{toastMessage.text}</span>
        </div>
      )}

      {/* Main Glass Card Container */}
      <div className="neo-glass rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden group border border-cyan-500/30">
        {/* Glowing Corner Accents */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/30 transition-all duration-700"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none"></div>

        {/* Card Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-4 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            PC Rig Builder Access
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {mode === "login" ? (
              <>
                Welcome <span className="text-gradient-neon">Back</span>
              </>
            ) : (
              <>
                Create <span className="text-gradient-neon">Account</span>
              </>
            )}
          </h2>
          <p className="text-sm text-cyan-200/60 mt-2">
            {mode === "login"
              ? "Sign in to access saved builds & lowest site price tracker"
              : "Register to get custom budget PC recommendations"}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-cyan-950/60 border border-cyan-500/20 mb-8">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              mode === "login"
                ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold shadow-lg glow-cyan"
                : "text-cyan-300/60 hover:text-cyan-200"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              mode === "register"
                ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 font-bold shadow-lg glow-cyan"
                : "text-cyan-300/60 hover:text-cyan-200"
            }`}
          >
            Register
          </button>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Registration Name Field */}
          {mode === "register" && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-200/80 ml-1">
                Full Name
              </label>
              <div className="relative flex items-center">
                <User className="absolute left-4 w-5 h-5 text-cyan-400/60" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Aman Sharma"
                  className="w-full neo-input rounded-xl py-3 pl-12 pr-4 text-sm placeholder-cyan-300/30"
                  required
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-cyan-200/80 ml-1">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-4 w-5 h-5 text-cyan-400/60" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@pcbuilder.com"
                className="w-full neo-input rounded-xl py-3 pl-12 pr-4 text-sm placeholder-cyan-300/30"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-cyan-200/80 ml-1">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-4 w-5 h-5 text-cyan-400/60" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••••••"
                className="w-full neo-input rounded-xl py-3 pl-12 pr-11 text-sm placeholder-cyan-300/30"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-cyan-400/60 hover:text-cyan-300 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Registration Confirm Password */}
          {mode === "register" && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-cyan-200/80 ml-1">
                  Confirm Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 w-5 h-5 text-cyan-400/60" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••••••••"
                    className="w-full neo-input rounded-xl py-3 pl-12 pr-11 text-sm placeholder-cyan-300/30"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 text-cyan-400/60 hover:text-cyan-300 focus:outline-none"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* PC Goal Selection */}
              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-medium text-cyan-200/80 ml-1">
                  Primary PC Building Goal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, pcGoal: "Gaming" })}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition-all ${
                      formData.pcGoal === "Gaming"
                        ? "bg-cyan-600/30 border-cyan-400 text-white shadow-sm"
                        : "bg-cyan-950/30 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
                    }`}
                  >
                    <Gamepad2 className="w-3.5 h-3.5" />
                    Gaming
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, pcGoal: "Editing" })}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition-all ${
                      formData.pcGoal === "Editing"
                        ? "bg-cyan-600/30 border-cyan-400 text-white shadow-sm"
                        : "bg-cyan-950/30 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    Editing
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, pcGoal: "Coding" })}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition-all ${
                      formData.pcGoal === "Coding"
                        ? "bg-cyan-600/30 border-cyan-400 text-white shadow-sm"
                        : "bg-cyan-950/30 border-cyan-500/20 text-cyan-300/60 hover:text-cyan-200"
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    Coding
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Options (Remember Me & Forgot Password) */}
          {mode === "login" && (
            <div className="flex items-center justify-between text-xs py-1">
              <label className="flex items-center gap-2 cursor-pointer text-cyan-200/75 hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-cyan-500/40 bg-cyan-950/80 text-cyan-600 focus:ring-cyan-500 accent-cyan-500"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => setIsForgotModalOpen(true)}
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full relative group overflow-hidden py-3.5 px-6 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 shadow-xl glow-cyan transition-all duration-300 transform active:scale-[0.98] disabled:opacity-70 mt-2"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></div>
                  Authenticating...
                </>
              ) : (
                <>
                  {mode === "login" ? "Sign In to PC Builder" : "Create PC Builder Account"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </span>
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="w-full border-t border-cyan-500/20"></div>
          <span className="absolute px-3 bg-[#0a101f] text-xs text-cyan-300/50 uppercase tracking-widest font-mono">
            or continue with
          </span>
        </div>

        {/* Social Logins */}
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => showNotification("success", "Google login connected.")}
            className="flex items-center justify-center py-2.5 rounded-xl neo-glass-subtle hover:border-cyan-500/50 hover:bg-cyan-900/30 transition-all duration-200 group"
            title="Google Sign In"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.3-.7-.6-1.5-.6-2.5z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
            </svg>
          </button>
          <button
            type="button"
            onClick={() => showNotification("success", "GitHub login connected.")}
            className="flex items-center justify-center py-2.5 rounded-xl neo-glass-subtle hover:border-cyan-500/50 hover:bg-cyan-900/30 transition-all duration-200 group"
            title="GitHub Sign In"
          >
            <svg className="w-5 h-5 fill-current text-cyan-200 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </button>
          <button
            type="button"
            onClick={() => showNotification("success", "Apple login connected.")}
            className="flex items-center justify-center py-2.5 rounded-xl neo-glass-subtle hover:border-cyan-500/50 hover:bg-cyan-900/30 transition-all duration-200 group"
            title="Apple Sign In"
          >
            <svg className="w-5 h-5 fill-current text-cyan-200 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.12-1.96.99-3.1-.96.04-2.13.64-2.82 1.44-.61.71-1.14 1.87-.99 2.98 1.07.08 2.15-.5 2.82-1.32z"/>
            </svg>
          </button>
        </div>

        {/* Bottom Switch */}
        <p className="text-center text-xs text-cyan-200/60 mt-6">
          {mode === "login" ? (
            <>
              Don&apos;t have an account yet?{" "}
              <button
                type="button"
                onClick={() => setMode("register")}
                className="text-cyan-400 font-semibold hover:text-cyan-300 hover:underline ml-1"
              >
                Register Now
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-cyan-400 font-semibold hover:text-cyan-300 hover:underline ml-1"
              >
                Sign In
              </button>
            </>
          )}
        </p>
      </div>

      {/* Forgot Password Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="neo-glass w-full max-w-md rounded-3xl p-8 relative border border-cyan-500/40 shadow-2xl">
            <button
              onClick={() => setIsForgotModalOpen(false)}
              className="absolute top-5 right-5 text-cyan-300/60 hover:text-white text-xl"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold text-white mb-2">Reset Password</h3>
            <p className="text-sm text-cyan-200/60 mb-6">
              Apna email enter karein taaki hum aapko password reset link bhej sakein.
            </p>
            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-cyan-200/80 block mb-1">
                  Registered Email
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="your.email@pcbuilder.com"
                  className="w-full neo-input rounded-xl py-3 px-4 text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={forgotSent}
                className="w-full py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 glow-cyan transition-all"
              >
                {forgotSent ? "Sending Email..." : "Send Reset Link"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
