'use client';

import { useState, useEffect } from "react";

type MemoryGameProps = {
  onComplete: () => void;
};

type Card = {
  id: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
};

const SYMBOLS = ["🍎", "🍌", "🍇", "🍉", "🍒", "🍋"];

export default function MemoryGame({ onComplete }: MemoryGameProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [firstChoice, setFirstChoice] = useState<Card | null>(null);
  const [secondChoice, setSecondChoice] = useState<Card | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [matches, setMatches] = useState(0);

  // Initialize and shuffle cards
  useEffect(() => {
    const shuffled = [...SYMBOLS, ...SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        flipped: false,
        matched: false,
      }));
    setCards(shuffled);
  }, []);

  const handleCardClick = (card: Card) => {
    if (disabled || card.flipped || card.matched) return;

    const newCards = cards.map(c =>
      c.id === card.id ? { ...c, flipped: true } : c
    );
    setCards(newCards);

    if (!firstChoice) {
      setFirstChoice(card);
    } else if (!secondChoice) {
      setSecondChoice(card);
      setDisabled(true);

      setTimeout(() => {
        checkMatch(card);
      }, 800);
    }
  };

  const checkMatch = (secondCard: Card) => {
    if (firstChoice && firstChoice.symbol === secondCard.symbol) {
      setCards(prev =>
        prev.map(c =>
          c.symbol === secondCard.symbol ? { ...c, matched: true } : c
        )
      );
      setMatches(prev => prev + 1);
    } else {
      setCards(prev =>
        prev.map(c =>
          c.id === firstChoice?.id || c.id === secondCard.id
            ? { ...c, flipped: false }
            : c
        )
      );
    }
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
  };

  // Complete when all pairs matched
  useEffect(() => {
    if (matches === SYMBOLS.length) {
      setTimeout(onComplete, 800);
    }
  }, [matches, onComplete]);

  return (
    <div className="p-6 items-center text-white max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Memory Challenge</h2>
      <p className="text-center mb-4 text-sm text-gray-300">
        Match all the pairs to continue
      </p>

      <div className="grid grid-cols-3 justify-items-center gap-4">
  {cards.map(card => (
    <button
      key={card.id}
      onClick={() => handleCardClick(card)}
      className={`h-20 w-20 rounded-xl flex items-center justify-center text-2xl font-bold cursor-pointer border transition-all duration-300
        ${card.flipped || card.matched ? "bg-green-600 border-green-400" : "bg-gray-700 border-gray-600 hover:bg-gray-600"}`}
    >
      {(card.flipped || card.matched) && card.symbol}
    </button>
  ))}
</div>
    </div>
  );
}
