'use client';

import { useState } from "react";

type ChessModalProps = {
  onComplete: () => void;
};

type Position = {
  image: string; // path to chess image
  options: string[]; // multiple choice
  correct: string; // correct move
  explanation: string; // explanation for educational purposes
};

export default function ChessModal({ onComplete }: ChessModalProps) {
  const positions: Position[] = [
    {
      image: "/chessmove1.png",
      options: ["Nxe5", "Qh5", "Bb5"],
      correct: "Nxe5",
      explanation: "Nxe5 wins material and improves White's position.",
    },
    {
      image: "/chessmove2.png",
      options: ["Ne5+", "Qf3", "Bg5"],
      correct: "Ne5+",
      explanation: "Ne5+ forks the Black king and queen.",
    },
    {
      image: "/chessmove3.png",
      options: ["Ng5", "Qf3", "Bc4"],
      correct: "Ng5",
      explanation: "Ng5 targets the vulnerable f7 square.",
    },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return;
    setSelectedOption(option);
    setShowExplanation(true);

    if (option === positions[currentStep].correct) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentStep + 1 >= positions.length) {
        if (score + (option === positions[currentStep].correct ? 1 : 0) >= 2) {
          onComplete(); // user passed
        } else {
          setCurrentStep(0);
          setScore(0);
        }
      } else {
        setCurrentStep(prev => prev + 1);
      }
      setSelectedOption(null);
      setShowExplanation(false);
    }, 2000);
  };

  const position = positions[currentStep];

  return (
    <div className="p-6 rounded-xl max-w-lg mx-auto text-white">
      <h2 className="text-2xl font-bold mb-4 text-center">Chess Puzzle {currentStep + 1}</h2>

      <div className="mb-6 flex justify-center">
        <div className="w-64 h-64 overflow-hidden rounded-lg border-2 border-gray-700 shadow-lg">
          <img
            src={position.image}
            alt={`Chess Position ${currentStep + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {position.options.map(option => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedOption}
            className={`px-4 py-2 cursor-pointer rounded-lg border font-semibold transition-colors duration-200 ${
              selectedOption === option
                ? option === position.correct
                  ? "bg-green-600 border-green-400 text-white"
                  : "bg-red-600 border-red-400 text-white"
                : "bg-gray-700 hover:bg-gray-600 text-white"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {showExplanation && (
        <p className="mt-4 text-sm text-gray-300 italic text-center">{position.explanation}</p>
      )}

      <p className="mt-4 text-sm text-gray-400 text-center">
        Score: {score}/{positions.length}
      </p>
    </div>
  );
}
