
import React from "react";
import coin from '../assets/coin-icon.svg';
import coin2 from '../assets/coin2.svg';
import coin3 from '../assets/coin3.svg';
import see from '../assets/see.svg';
import Line from '../assets/group.svg';
import Graph from '../assets/Graph.svg';
import seemore from '../assets/seemore.svg';
import crypto from '../assets/crypto.svg';
import coin4 from '../assets/coin4.svg';

// CryptoCard component
const CryptoCard = ({ icon, symbol, name, price, change, chart, arrow }) => {
  return (
    <div 
      style={{ fontFamily: 'Roboto' }} 
      className="w-full max-w-[180px] sm:max-w-[200px] md:max-w-[220px] lg:max-w-[240px] bg-white border shadow-md rounded-xl p-2 sm:p-3 md:p-4 flex flex-col gap-2 sm:gap-3"
    >
      {/* Header (icon + name) */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 sm:gap-2">
          <img src={icon} alt={symbol} className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full" />
          <div className="flex flex-row gap-1 sm:gap-2">
            <span className="text-sm sm:text-base md:text-[16px] font-semibold text-[#64748B]">
              {symbol}
            </span>
            <span className="text-[8px] sm:text-[9px] md:text-[10px] font-semibold text-[#64748B] bg-[#E2E8F0] px-1 py-0.5 sm:py-1 rounded">
              {name}
            </span>
          </div>
        </div>
        <img src={arrow} alt="arrow" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full" />
      </div>

      {/* Price */}
      <div className="text-base sm:text-lg md:text-xl font-semibold text-[#64748B]">
        ₹{price.toLocaleString("en-IN")}
      </div>

      {/* Change + chart */}
      <div className="flex items-center justify-between">
        <span
          className={`text-sm sm:text-base md:text-[18px] font-medium ${
            change < 0 ? "text-red-500" : "text-[#22C55E]"
          }`}
        >
          {change}%
        </span>
        <img src={chart} alt="chart" className="w-16 sm:w-18 md:w-20 h-6 sm:h-7 md:h-8" />
      </div>
    </div>
  );
};

// Main container
export default function CryptoList() {
  const coins = [
    {
      icon: coin,
      symbol: "BTC",
      name: "Bitcoin",
      price: 65623.54,
      change: 1.41,
      chart: Line,
      arrow: see,
    },
    {
      icon: coin2,
      symbol: "ETH",
      name: "Ethereum",
      price: 65623.54,
      change: -1.41,
      chart: Graph,
      arrow: seemore,
    },
    {
      icon: coin3,
      symbol: "BNB",
      name: "Binance",
      price: 65623.54,
      change: 1.41,
      chart: Line,
      arrow: see,
    },
    {
      icon: crypto,
      symbol: "TRX",
      name: "Tron",
      price: 65623.54,
      change: 1.41,
      chart: Graph,
      arrow: seemore,
    },
    {
      icon: coin4,
      symbol: "USDT",
      name: "Tether",
      price: 65623.54,
      change: -1.41,
      chart: Line,
      arrow: see,
    },
    {
      icon: coin,
      symbol: "BTC",
      name: "Bitcoin",
      price: 65623.54,
      change: 1.41,
      chart: Graph,
      arrow: seemore,
    },
  ];

  return (
    <div className="grid grid-cols-2  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4 p-2 sm:px-16">
      {coins.map((coin, i) => (
        <CryptoCard key={i} {...coin} />
      ))}
    </div>
  );
}
