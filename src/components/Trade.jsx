
import frame2 from '../assets/frame2.svg'
import frame3 from '../assets/frame3.svg'
import React, { useState } from 'react';
import walletChart from "../assets/image7.png"; // chart image
import stat from "../assets/stat1.svg"
import btcIcon from "../assets/coin-icon.svg";
import ethIcon from "../assets/coin2.svg";
import dashIcon from "../assets/coin3.svg";

const Trade = () => {
    const [activeTab, setActiveTab] = useState('Buy');
    const data = [
        {
            name: 'Bitcoin | BTC',
            value: '₹56,623.54',
            change: '+1.41%',
            icon: btcIcon,
            trend: 'up',
            graph: stat,
        },
        {
            name: 'Ethereum | ETH',
            value: '₹4,267.90',
            change: '+2.22%',
            icon: ethIcon,

            trend: 'up',
            graph: stat,
        },
        {
            name: 'Binance | BNB',
            value: '₹587.74',
            change: '-0.82%',
            icon: dashIcon,

            trend: 'down',
            graph: stat,
        },
    ];
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 px-12">
                {/* Insta Trade Section */}
                <div className="bg-white rounded-lg shadow-lg p-4">
                    <div className="flex">
                        {/* Left Side - Insta Trade Info */}
                        <div>
                            <div className="text-[24px] font-bold text-[#65558F] mb-4">
                                Insta Trade - <br />Buy / Sell
                            </div>
                            <p className="text-[14px] text-gray-600">
                                Trade your favorite crypto <br />
                                pairs instantly at lightning <br />
                                speed. No complex <br />
                                charts — just pick, swap, and go.
                            </p>
                        </div>

                        {/* Right Side - Buy/Sell Interface */}
                        <div className="pl-6 border-l border-gray-200">
                            {/* Buy/Sell Tabs */}
                            <div className="flex mb-6">
                                <button
                                    onClick={() => setActiveTab('Buy')}
                                    className={`flex-1 py-1 px-4 text-sm font-medium rounded-l-lg border ${activeTab === 'Buy'
                                        ? 'bg-purple-600 text-white border-purple-600'
                                        : 'bg-gray-100 text-gray-600 border-gray-300'
                                        }`}
                                >
                                    Buy
                                </button>
                                <button
                                    onClick={() => setActiveTab('Sell')}
                                    className={`flex-1 py-1 px-4 text-sm font-medium rounded-r-lg border ${activeTab === 'Sell'
                                        ? 'bg-purple-600 text-white border-purple-600'
                                        : 'bg-gray-100 text-gray-600 border-gray-300'
                                        }`}
                                >
                                    Sell
                                </button>
                            </div>

                            {/* Wallet Info */}
                            <div className="mb-6 text-center text-[#64748B]">
                                <div className="text-xs mb-1">Estimated Buying Price</div>
                                <div className="text-lg font-semibold">₹1,63,373.27</div>
                                <div className="text-xs">How much do you want to buy?</div>
                            </div>

                            {/* Input Section */}
                            <div className="flex flex-col">
                                <input
                                    className="shadow border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none"
                                    type="text"
                                    placeholder="In Rupees"
                                />
                                <input
                                    className="shadow border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none"
                                    type="text"
                                    placeholder="In ETH"
                                />
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-600 text-xs">Balance: ₹0.00</span>
                                    <button className="text-black text-xs">Add Funds</button>
                                </div>

                                <div className="text-center mb-3">
                                    <span className="text-xs text-gray-500">
                                        You Pay 0.01 • You Get 633.21
                                    </span>
                                </div>

                                <button className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-1 px-4 rounded-lg transition-colors">
                                    {activeTab} BTC
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

             
                <div className="rounded-lg shadow-lg bg-white px-4 flex flex-col">
                    {/* Chart Image */}
                    <img
                        src={frame2}
                        alt="Chart"
                        className="w-full h- object-cover rounded-md"
                    />

                    {/* Text Content */}
                    <div className="mt-4 text-left">
                        <h3 className="text-[24px] text-[#65558F] font-bold">
                            Spot Trade — Power for the Pros
                        </h3>
                        <p className="text-[18px] text-[#64748B] mt-2">
                            Dive deep into live order books, advanced charting, and real-time trades.
                            For traders who love precision.
                        </p>
                    </div>
                </div>


                {/* Buy Now Pay Later Section */}
                <div className=" text-white p-4 rounded-lg shadow-lg bg-white flex flex-col ">
                    <h3 className="font-bold text-[24px] text-[#65558F]">Buy Now Pay Later</h3>
                    <p className='text-[#64748B] text-[18px]'>Buy crypto and pay in easy installments</p>
                    <p className='text-[#64748B] text-[18px]'>with lightning fast transactions</p>
                    <img src={frame3} alt="Coin" className=" mt-4 mx-auto" />
                </div>
            </div>
            <div className="bg-white  p-6 px-12 flex flex-col">


                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Card - Secure Wallet */}
                    <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col">
                        <p className="text-[24px] font-bold text-[#65558F] mb-2">
                            Secure Wallet — Your Crypto, Your Control
                        </p>
                        <p className="text-[18px] text-[#64748B] mb-6">
                            Manage, send, and receive your crypto assets securely. Backed by
                            multi-layer encryption and full custody options.
                        </p>

                        <div className="flex justify-center items-center w-full">
                            <img
                                src={walletChart}
                                alt="Wallet Chart"
                                className="w-[500px] "
                            />
                        </div>

                    </div>

              
                    {/* <div className=" mx-auto bg-white shadow-lg  rounded-lg p-6 font-sans">
     

                        {data.map((coin, index) => (
                            <div key={index} className="grid grid-cols-4 gap-4 items-center  py-2 ">
                                <div className="flex items-center gap-2 text-[#65558F] font-semibold">
                                    <img src={coin.icon} alt={coin.name} className="w-6 h-6" />
                                    <span>{coin.name}</span>
                                </div>

                                <div className="text-[#65558F]">{coin.value}</div>
                                <div className={`${coin.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                    {coin.change}
                                </div>
                                <div>
                                    <img
                                        src={coin.graph}
                                        alt={`${coin.name} trend`}
                                        className="w-16 pt-2 object-contain"
                                    />
                                </div>
                            </div>
                        ))}

                        <p className="text-[24px] mt-4 font-bold text-[#65558F] mb-2">
                            Seamless Crypto Trading Experience
                        </p>
                        <p className="text-[19px] text-[#64748B] mb-6">
                            Experience seamless, fast and transparent transactions with
                            cutting-edge security and real-time market insights.
                        </p>
                    </div> */}
                    <div className="mx-auto bg-white shadow-lg rounded-lg p-6 font-sans">
  {data.map((coin, index) => (
    <div
      key={index}
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-center py-2"
    >
      <div className="flex items-center gap-2 text-[#65558F] font-semibold">
        <img src={coin.icon} alt={coin.name} className="w-6 h-6" />
        <span>{coin.name}</span>
      </div>

      <div className="text-[#65558F]">{coin.value}</div>

      <div
        className={`${coin.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
      >
        {coin.change}
      </div>

      <div className="hidden sm:block lg:block">
        {/* Graph only visible from sm and up */}
        <img
          src={coin.graph}
          alt={`${coin.name} trend`}
          className="w-16 pt-2 object-contain"
        />
      </div>
    </div>
  ))}

  <p className="text-[24px] mt-4 font-bold text-[#65558F] mb-2">
    Seamless Crypto Trading Experience
  </p>
  <p className="text-[19px] text-[#64748B] mb-6">
    Experience seamless, fast and transparent transactions with
    cutting-edge security and real-time market insights.
  </p>
</div>

                </div>
            </div>
        </>
    );
};

export default Trade;
