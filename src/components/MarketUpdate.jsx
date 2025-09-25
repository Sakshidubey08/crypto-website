
import React from 'react';
import { FaSearch } from 'react-icons/fa';
import btc from '../assets/coin-icon.svg';
import eth from '../assets/coin2.svg';
import bnb from '../assets/coin3.svg';
import usdt from '../assets/coin4.svg';
import sol from '../assets/coin2.svg';
import xrp from '../assets/coin-icon.svg';
import stat from '../assets/stat1.svg';
import stat2 from '../assets/chart-state 2 (2).svg';
import stat3 from '../assets/chart3.svg';
import stat4 from '../assets/chart4.svg';
import stat5 from '../assets/chart5.svg';
import stat6 from '../assets/chart6.svg';

const coins = [
    {
        id: 1,
        name: 'Bitcoin',
        symbol: 'BTC',
        price: '₹56,623.54',
        change: '+1.41%',
        changePositive: true,
        icon: btc,
        chart: stat,
    },
    {
        id: 2,
        name: 'Ethereum',
        symbol: 'ETH',
        price: '₹4,267.90',
        change: '+2.22%',
        changePositive: true,
        icon: eth,
        chart: stat2,
    },
    {
        id: 3,
        name: 'Binance',
        symbol: 'BNB',
        price: '₹587.74',
        change: '-0.82%',
        changePositive: false,
        icon: bnb,
        chart: stat3,
    },
    {
        id: 4,
        name: 'Tether',
        symbol: 'USDT',
        price: '₹0.9998',
        change: '-0.03%',
        changePositive: false,
        icon: usdt,
        chart: stat4,
    },
    {
        id: 5,
        name: 'Solana',
        symbol: 'SOL',
        price: '₹213.67',
        change: '-0.53%',
        changePositive: false,
        icon: sol,
        chart: stat5,
    },
    {
        id: 6,
        name: 'XRP',
        symbol: 'XRP',
        price: '₹1.04',
        change: '-0.44%',
        changePositive: false,
        icon: xrp,
        chart: stat6,
    },
];

const MarketUpdate = () => {
    return (
        <div className="px-4 sm:px-6 md:px-16 py-6 sm:py-8 md:py-10 bg-white">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6">
                <div>
                    <h2 className="text-3xl sm:text-4xl md:text-[51px] mb-4 font-semibold text-[#65558F]">
                        Market Update
                    </h2>
                    <p className="text-lg sm:text-xl md:text-[24px] text-[#65558F] mt-1">
                        Cryptocurrency Categories
                    </p>
                </div>
                {/* Search Bar */}
                <div className="relative mt-4 md:mt-0 w-full sm:w-80 md:w-64">
                    <input
                        type="text"
                        placeholder="Search Coin"
                        className="w-full px-3 py-2 sm:px-4 sm:py-2 border border-gray-300 rounded-lg pl-8 sm:pl-10 text-xs sm:text-sm focus:outline-none"
                    />
                    <FaSearch className="absolute top-2 sm:top-3 left-2 sm:left-3 text-gray-400 text-xs sm:text-sm" />
                </div>
            </div>

            <div className="overflow-x-auto border">
                <table className="w-full text-xs sm:text-sm text-left">
                    <thead>
                        <tr className="text-[#65558F] text-base sm:text-lg md:text-[22px] border-b uppercase">
                            <th className="px-2 sm:px-3 md:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4">No</th>
                            <th className="px-2 sm:px-3 md:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4">Name</th>
                            <th className="px-2 sm:px-3 md:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4">Last Price</th>
                            <th className="px-2 sm:px-3 md:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4">Change</th>
                            <th className="px-2 sm:px-3 md:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4">Market Stats</th>
                            <th className="px-2 sm:px-3 md:px-4 pt-3 sm:pt-4 pb-3 sm:pb-4">Trade</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {coins.map((coin) => (
                            <tr key={coin.id} className="bg-white shadow pt-3 sm:pt-4 rounded-lg">
                                <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 font-medium">{coin.id}</td>
                                <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 flex items-center gap-2">
                                    <img src={coin.icon} alt={coin.symbol} className="w-6 sm:w-8 md:w-auto" />
                                    <div>
                                        <p className="text-base sm:text-lg md:text-[20px] font-semibold text-[#65558F]">
                                            {coin.name} | {coin.symbol}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-[#65558F] text-base sm:text-lg md:text-[20px]">
                                    {coin.price}
                                </td>
                                <td
                                    className={`px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-base sm:text-lg md:text-[20px] font-medium ${
                                        coin.changePositive ? 'text-green-600' : 'text-red-500'
                                    }`}
                                >
                                    {coin.change}
                                </td>
                                <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                                    <img src={coin.chart} alt="chart" className="w-20 sm:w-24 md:w-auto" />
                                </td>
                                <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                                    <button className="bg-[#A98891] text-white text-sm sm:text-base md:text-[22px] px-3 sm:px-4 py-2 sm:py-3 rounded-md hover:bg-[#6d3fcb]">
                                        Explore
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-4">
                <a href="#" className="text-base sm:text-lg md:text-[22px] text-[#65558F] underline">
                    See All Coins
                </a>
            </div>
        </div>
    );
};

export default MarketUpdate;