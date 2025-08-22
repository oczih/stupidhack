'use client';

import { useState, useEffect, useRef } from "react";

export default function ReactionCaptcha({ onComplete }: { onComplete: () => void }) {
  const [status, setStatus] = useState<'waiting' | 'ready' | 'tooSoon' | 'success' | 'fail'>('waiting');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Start the random timer
  useEffect(() => {
    const delay = 1000 + Math.random() * 3000; // 1-4 seconds
    timeoutRef.current = setTimeout(() => {
      setStatus('ready');
      startTimeRef.current = performance.now();
    }, delay);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleClick = () => {
    if (status === 'waiting') {
      setStatus('tooSoon');
    } else if (status === 'ready') {
      const endTime = performance.now();
      const reaction = endTime - startTimeRef.current;
      setReactionTime(reaction);

      if (reaction <= 300) {
        setStatus('success');
        onComplete();
      } else {
        setStatus('fail');
      }
    }
  };

  const reset = () => {
    setStatus('waiting');
    setReactionTime(null);
    const delay = 1000 + Math.random() * 3000;
    timeoutRef.current = setTimeout(() => {
      setStatus('ready');
      startTimeRef.current = performance.now();
    }, delay);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-900 text-white rounded-xl max-w-sm mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Reaction Time Test</h2>
      <div
        onClick={handleClick}
        className={`w-64 h-32 rounded-lg mb-4 cursor-pointer transition-colors duration-150
          ${status === 'ready' ? 'bg-blue-500' : status === 'tooSoon' ? 'bg-red-500' : 'bg-gray-700'}`}
      >
      </div>

      {status === 'waiting' && <p>Wait for the box to turn blue...</p>}
      {status === 'tooSoon' && <p className="text-red-400">Too soon! Click only when blue.</p>}
      {status === 'fail' && <p className="text-yellow-400">Too slow! Try again.</p>}
      {status === 'success' && <p className="text-green-400">Great! Reaction: {reactionTime?.toFixed(0)} ms ✅</p>}

      {(status === 'tooSoon' || status === 'fail') && (
        <button
          className="mt-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          onClick={reset}
        >
          Try Again
        </button>
      )}
    </div>
  );
}
