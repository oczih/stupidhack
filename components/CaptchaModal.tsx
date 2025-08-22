'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CryptoCaptcha from "./StockCaptcha";
import ChessModal from "./ChessModal";
import ReactionCaptcha from "./ReactionCaptcha";
import GermanQuiz from "./GermanQuiz";
import MemoryGame from "./MemoryGame";
import MonsterTierList from "./MonsterTierlist";

export default function CaptchaModal({ onclose, onComplete }: { onclose: () => void, onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const nextStep = () => {
    if (currentStep === totalSteps) {
      // Last step completed
      onComplete();  // Notify parent (LandingPage) that captcha is done
      onclose();     // Close the modal
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };
  const renderStep = () => {
    switch (currentStep) {
      case 1: return <CryptoCaptcha onComplete={nextStep} />;
      case 2: return <ChessModal onComplete={nextStep} />;
      case 3: return <ReactionCaptcha onComplete={nextStep} />;
      case 4: return <GermanQuiz onComplete={nextStep} />;
      case 5: return <MemoryGame onComplete={nextStep}/>;
      case 6: return <MonsterTierList onComplete={nextStep}/>;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="relative w-full max-w-lg p-8 bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden">

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-500/5 pointer-events-none" />

        {/* Close button */}
        <button
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-slate-800/70 cursor-pointer"
          onClick={onclose}
          aria-label="Close"
        >
          ✕
        </button>

        {/* Progress dots */}
        <div className="flex justify-center mb-4 gap-2">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i + 1 <= currentStep ? "bg-pink-500 shadow-lg" : "bg-gray-600"
              }`}
            />
          ))}
        </div>

        {/* Step content with animation */}
        <div className="min-h-[400px] flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
