'use client'

import { useState } from "react";
import CryptoCaptcha from "./StockCaptcha";
import ChessModal from "./ChessModal"
import ReactionCaptcha from "./ReactionCaptcha";
import GermanQuiz from "./GermanQuiz";
export default function CaptchaModal({ onclose }: { onclose: () => void }) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  function handleClose() {
    onclose();
  }
  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <div className="text-white"><CryptoCaptcha onComplete={nextStep} /></div>;
      case 2:
        return <div className="text-white"><ChessModal onComplete={nextStep} /></div>;
      case 3:
        return <div className="text-white"><ReactionCaptcha onComplete={nextStep} /></div>;
      case 4:
        return <div className="text-white"><GermanQuiz onComplete={nextStep} /></div>;
      case 5:
        return <div>Step 5</div>;
      case 6:
        return <div>Step 6</div>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 min-h-screen flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl p-8 w-full max-w-lg relative animate-scale-in overflow-hidden">
        {/* Gradient overlay for visual appeal */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-purple-500/5 pointer-events-none" />

        {/* Close button */}
        <button
          className="absolute cursor-pointer z-30 text-center top-4 right-4 text-gray-400 transition-colors duration-200 z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-800/70"
          onClick={handleClose}
          aria-label="Close"
        >
          ✕
        </button>

        {/* Step content */}
        <div className="min-h-[400px] relative z-10 flex items-center justify-center">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}
