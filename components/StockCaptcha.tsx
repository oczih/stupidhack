'use client';

import { useEffect, useRef, useState } from "react";

const CRYPTOS = ["BTC", "ETH", "DOGE", "SOL", "ADA", "MATIC"];

type StepStatus = "idle" | "investing" | "win" | "fail";

export default function CryptoCaptcha({ onComplete }: { onComplete: () => void }) {
  const [targetCrypto, setTargetCrypto] = useState(CRYPTOS[Math.floor(Math.random() * CRYPTOS.length)]);
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null);
  const [price, setPrice] = useState(1000);
  const [buyPrice, setBuyPrice] = useState<number | null>(null);
  const [buyIndex, setBuyIndex] = useState<number | null>(null);
  const [status, setStatus] = useState<StepStatus>("idle");
  const [coins, setCoins] = useState(0);
  const [profit, setProfit] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pricesRef = useRef<number[]>([1000]);
  const intervalRef = useRef<number | null>(null);

  // Get icon path
  const getCryptoIcon = (crypto: string) => {
    const mapping: Record<string, string> = {
      BTC: "/bitcoin-btc-logo.svg",
      ETH: "/ethereum-eth-logo.svg", 
      DOGE: "/dogecoin-doge-logo.svg",
      SOL: "/solana-sol-logo.svg",
      ADA: "/cardano-ada-logo.svg",
      MATIC: "/polygon-matic-logo.svg",
    };
    return mapping[crypto];
  };

  // Simulate price changes with more realistic volatility
  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setPrice(prev => {
        // More realistic price movement with trend and volatility
        const trend = (Math.random() - 0.5) * 0.02; // Small trend bias
        const volatility = (Math.random() - 0.5) * 0.08; // Higher volatility
        const change = prev * (trend + volatility);
        const newPrice = Math.max(prev + change, 1);
        pricesRef.current = [...pricesRef.current.slice(-99), newPrice];
        drawChart();
        return newPrice;
      });
    }, 800);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [targetCrypto]);

  // Draw chart with white grid and black background
  // Draw chart with glow under the line
const drawChart = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
  
    const w = canvas.width;
    const h = canvas.height;
  
    // Black background
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, w, h);
  
    // White grid
    ctx.strokeStyle = "#555555";
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  
    const data = pricesRef.current;
    if (data.length < 2) return;
  
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
  
    // Draw the price line
    ctx.beginPath();
    ctx.strokeStyle = "#00ff00";
    ctx.lineWidth = 2;
  
    data.forEach((p, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((p - min) / range) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
  
    ctx.stroke();
  
    // Create glow gradient under the line
    ctx.lineTo(w, h);       // bottom-right
    ctx.lineTo(0, h);       // bottom-left
    ctx.closePath();
  
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, "rgba(0, 255, 0, 0.4)"); // bright near line
    gradient.addColorStop(1, "rgba(0, 255, 0, 0)");   // fade to bottom
  
    ctx.fillStyle = gradient;
    ctx.fill();
  
    // Draw buy point dot if exists
    if (buyPrice !== null && buyIndex !== null && buyIndex < data.length) {
      const x = (buyIndex / (data.length - 1)) * w;
      const y = h - ((buyPrice - min) / range) * h;
  
      ctx.beginPath();
      ctx.fillStyle = "#ff4444";
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();
  
      ctx.beginPath();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.stroke();
    }
  };

  const handleBuy = () => {
    if (!selectedCrypto || status === "investing") return;
  
    setBuyPrice(price);
    setBuyIndex(pricesRef.current.length - 1);
    setStatus("investing");
    setCoins(prev => prev + 1);
    // Wait 4 seconds to simulate investment period
    setTimeout(() => {
      const finalPrice = pricesRef.current[pricesRef.current.length - 1];
      const profitMade = finalPrice - price;
      const profitPercentage = (profitMade / price) * 100;
  
      // More realistic win condition - need at least 2% profit
      if (profitPercentage > 2) {
        
        setProfit(prev => prev + profitMade);
        setStatus("win");
      } else {
        setStatus("fail");
      }
      
      drawChart(); // Redraw to show the buy dot
    }, 4000);
  };

  const handleNextStep = () => {
    onComplete();
    resetGame();
  };

  const handleTryAgain = () => {
    resetGame();
  };

  const resetGame = () => {
    setStatus("idle");
    setBuyPrice(null);
    setBuyIndex(null);
    setCoins(0)
    setTargetCrypto(CRYPTOS[Math.floor(Math.random() * CRYPTOS.length)]);
    const newStartPrice = 800 + Math.random() * 400; // Random start between 800-1200
    setPrice(newStartPrice);
    pricesRef.current = [newStartPrice];
  };

  // Initial chart draw
  useEffect(() => {
    drawChart();
  }, []);

  return (
    <div className="graph-wrapper p-4 text-center items-center rounded-xl max-w-lg mx-auto text-white">
      <h2 className="text-xl font-bold mb-4 text-center">Invest correctly</h2>

      <div className="crypto-info flex justify-between mb-2">
        <div className="flex flex-row gap-2">
      <img
          src={selectedCrypto ? getCryptoIcon(selectedCrypto) : getCryptoIcon(targetCrypto)}
          className="tab-icon w-8 h-8"
          alt={selectedCrypto || targetCrypto}
          onError={(e) => {
            // Fallback if image fails to load
            e.currentTarget.style.display = 'none';
          }}
        />
        <select
          className="crypto-select bg-gray-700 cursor-pointer text-white p-2 rounded"
          value={selectedCrypto || ""}
          onChange={e => setSelectedCrypto(e.target.value)}
          disabled={status === "investing"}
        >
          <option value="" disabled>Select Crypto</option>
          {CRYPTOS.map(c => <option className="cursor-pointer" key={c} value={c}>{c}</option>)}
        </select>
        </div>

        <div
    className={`text-lg font-mono ${
      buyPrice === null
        ? "text-[#00ff00]" // default green if not bought yet
        : price >= buyPrice
        ? "text-green-400" // profit
        : "text-red-400"   // loss
    }`}
  >
    ${price.toFixed(2)}
  </div>
      </div>

      <div className="canvas-wrapper mb-2">
        <canvas 
          ref={canvasRef} 
          width={380} 
          height={280} 
          className="graph rounded border border-gray-600" 
        />
      </div>

      <div className="crypto-bottom flex justify-between items-center">
        <div className="crypto-bottom-left">
          <div className="crypto-coins">Coins: {coins}</div>
          <div className={`crypto-profit ${profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            Profit: ${profit.toFixed(2)}
          </div>
        </div>

        <div className="crypto-actions flex gap-2">
          {status === "idle" && (
            <button
              className="crypto-btn bg-green-600 cursor-pointer hover:bg-green-700 px-4 py-2 rounded disabled:opacity-50"
              onClick={handleBuy}
              disabled={!selectedCrypto}
            >
              Buy
            </button>
          )}
          
          {status === "win" && (
            <button
              className="crypto-btn bg-blue-600 cursor-pointer hover:bg-blue-700 px-4 py-2 rounded"
              onClick={handleNextStep}
            >
              Next Step
            </button>
          )}
          
          {status === "fail" && (
            <button
              className="crypto-btn bg-red-600 cursor-pointer hover:bg-red-700 px-4 py-2 rounded"
              onClick={handleTryAgain}
            >
              Try Again
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 h-8 text-center">
        {status === "investing" && (
          <p className="text-blue-400">Investing... Wait for result...</p>
        )}
        {status === "win" && (
          <p className="text-green-400 font-bold">✅ Profitable trade! 🎉</p>
        )}
        {status === "fail" && (
          <p className="text-red-400 font-bold">❌ Trade lost money. Need 2%+ profit to win!</p>
        )}
      </div>

      <div className="mt-2 text-l text-white">
        {buyPrice && (
          <p>Buy price: ${buyPrice.toFixed(2)} | Current: ${price.toFixed(2)} | 
             Change: {((price - buyPrice) / buyPrice * 100).toFixed(1)}%</p>
        )}
      </div>
    </div>
  );
}