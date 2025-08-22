'use client';

import { useState, useEffect, useRef, useMemo } from "react";

type Word = {
  german: string;
  english: string;
};

const WORDS: Word[] = [
  { german: "Haus", english: "House" },
  { german: "Katze", english: "Cat" },
  { german: "Baum", english: "Tree" },
  { german: "Auto", english: "Car" },
  { german: "Buch", english: "Book" },
  { german: "Apfel", english: "Apple" },
];

export default function GermanQuiz({ onComplete }: { onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentWord = WORDS[currentIndex];

  // Set timer
  useEffect(() => {
    setTimeLeft(30);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex]);

  useEffect(() => {
    if (timeLeft <= 0) nextWord();
  }, [timeLeft]);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return;
    setSelectedOption(option);
    if (option === currentWord.english) setScore(prev => prev + 1);
    setTimeout(nextWord, 800);
  };

  const nextWord = () => {
    setSelectedOption(null);
    if (currentIndex + 1 >= WORDS.length) {
      onComplete();
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  // Stable options: correct + 2 random distractors
  const options = useMemo(() => {
    const opts = [currentWord.english];
  
    // Add 2 random distractors
    while (opts.length < 3) {
      const randWord = WORDS[Math.floor(Math.random() * WORDS.length)].english;
      if (!opts.includes(randWord)) opts.push(randWord);
    }
  
    // Shuffle the options so correct answer is not always first
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
  
    return opts;
  }, [currentWord]);

  const radius = 50;
  const circumference = Math.PI * radius;

  return (
    <div className="flex flex-col items-center p-6 bg-gray-900 text-white rounded-xl max-w-md mx-auto mt-10 relative">
      
      {/* Duolingo bird */}
      <img src="/duolingo-bird.svg" alt="Duolingo" className="w-16 h-16 mb-4" />

      <h2 className="text-xl font-bold mb-2">Translate this word</h2>
      <p className="text-2xl mb-4 font-mono">{currentWord.german}</p>

      <div className="grid grid-cols-1 gap-3 w-full">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => handleOptionClick(opt)}
            disabled={!!selectedOption}
            className={`px-4 py-2 cursor-pointer rounded border text-white font-bold ${
              selectedOption === opt
                ? opt === currentWord.english
                  ? "bg-green-600 border-green-400"
                  : "bg-red-600 border-red-400"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Half-circle timer */}
      <svg width={120} height={60} className="mt-6">
        <circle
          cx={60}
          cy={60}
          r={50}
          fill="transparent"
          stroke="#555555"
          strokeWidth={10}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={0}
          strokeLinecap="round"
        />
        <circle
          cx={60}
          cy={60}
          r={50}
          fill="transparent"
          stroke={timeLeft > 10 ? "#00ff00" : timeLeft > 5 ? "#ffff00" : "#ff4444"}
          strokeWidth={10}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={(circumference * (1 - timeLeft / 30))}
          strokeLinecap="round"
          transform="rotate(-180 60 60)"
        />
      </svg>

      <p className="mt-2 text-sm text-gray-400">Time left: {timeLeft}s</p>
      <p className="mt-1 text-sm text-gray-400">Score: {score}/{WORDS.length}</p>
    </div>
  );
}
