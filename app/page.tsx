'use client';

import Image from "next/image";
import { SessionProvider, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { Toaster } from "react-hot-toast";
import Link from "next/link";
import CaptchaModal from "@/components/CaptchaModal";
import { useRouter } from "next/navigation";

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
  const [mounted, setMounted] = useState(false)
  const router = useRouter();
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-lg font-medium text-slate-700">Loading Stupid Captcha...</span>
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
      localStorage.setItem("loggedIn", "true");
      router.push("/success");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#13072c]">
      <Toaster position="top-center" reverseOrder={false} />
  
      <h1 className="text-3xl font-extrabold text-white mb-2 text-center drop-shadow-lg">
        Hello Welcome To My App
      </h1>
      <h1 className="text-5xl font-extrabold text-white mb-6 text-center drop-shadow-lg">
        Please Log In
      </h1>
  
      {/* White centered box */}
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="space-y-4 text-center">
          {/* Email Field */}
          <div>
            <div className="relative">
              <input
                type="email"
                placeholder="Email Address*"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`w-full pl-4 pr-4 py-3 bg-gray-100 rounded-xl shadow-sm text-gray-900 placeholder-gray-500 focus:outline-none transition-all duration-200 ${
                  errors.email ? "border border-red-500" : "border border-gray-300"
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
                className={`w-full pl-4 pr-12 py-3 bg-gray-100 rounded-xl shadow-sm text-gray-900 placeholder-gray-500 focus:outline-none transition-all duration-200 ${
                  errors.password ? "border border-red-500" : "border border-gray-300"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-purple-600 transition-colors"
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
  
          {/* Captcha Box */}
          <div
            onClick={() => !captchaCompleted && setCaptchaModalOpen(true)}
            className={`w-10 h-10 border-2 rounded-md flex items-center justify-center mx-auto cursor-pointer transition
              ${captchaCompleted ? "bg-green-100 border-green-500 text-green-700" : "bg-white border-gray-400"}`}
          >
            {captchaCompleted && "✔"}
          </div>
  
          {/* Sign-in button */}
          <button
            type="button"
            onClick={handleEmailSignIn}
            disabled={!mounted || !captchaCompleted}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2"
          >
            Sign in
          </button>
        </div>
      </div>
  
      {/* Captcha Modal */}
      {captchaModalOpen && (
        <CaptchaModal
          onclose={() => setCaptchaModalOpen(false)}
          onComplete={() => {
            setCaptchaCompleted(true);
            setCaptchaModalOpen(false);
          }}
        />
      )}
    </div>
  );
  
}
