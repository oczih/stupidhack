'use client';

import Image from "next/image";
import { SessionProvider, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { Toaster } from "react-hot-toast";
import Link from "next/link";
import CaptchaModal from "@/components/CaptchaModal";

export default function LandingPage() {
  return (
      <Landing />
  );
}

function Landing() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [captchaCompleted, setCaptchaCompleted] = useState(false);
  const [captchaModalOpen, setCaptchaModalOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-lg font-medium text-slate-700">Stupid Captcha...</span>
        </div>
      </div>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleEmailSignIn = () => {
    try {
      // TODO: implement sign in logic
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#13072c]">
      <Toaster position="top-center" reverseOrder={false} />

      <h1 className="text-3xl font-extrabold text-white mb-4 text-center drop-shadow-lg">
        Hello Welcome To My App
      </h1>
      <h1 className="text-5xl font-extrabold text-white mb-4 text-center drop-shadow-lg">
        Please Log In
      </h1>

      <div className="space-y-4 max-w-4xl items-center">
        {/* Email Field */}
        <div>
          <div className="relative">
            <input
              type="email"
              placeholder="Email Address*"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={`w-full pl-4 pr-4 py-3 bg-white/10 rounded-xl shadow-sm text-white placeholder-gray-400 hover:outline hover:outline-white transition-all duration-200 ${
                errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-200 focus:ring-purple-400"
              }`}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password*"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className={`w-full pl-4 pr-12 py-3 bg-white/10 rounded-xl shadow-sm text-white placeholder-gray-400 hover:outline hover:outline-white transition-all duration-200 ${
                errors.password
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-200 focus:ring-purple-400"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400 hover:text-purple-600 transition-colors"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.password}
            </p>
          )}
        </div>

        <button
          className="px-3 py-3 cursor-pointer bg-white"
          onClick={() => setCaptchaModalOpen(true)}
        >
          {/* captcha modal trigger */}
        </button>

        <button
          type="button"
          onClick={handleEmailSignIn}
          disabled={loading || !captchaCompleted}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {!captchaCompleted ? "Complete Captcha" : "Sign in"}
        </button>
      </div>
        {captchaModalOpen && <CaptchaModal onclose={() => setCaptchaModalOpen(false)} />}
      <div className="text-center mt-6 w-full">
        <p className="text-white text-sm">
          Need advice?{" "}
          <Link href="/advice" className="text-purple-600 hover:text-purple-500 underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
