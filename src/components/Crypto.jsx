import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import Banner from '../assets/crypto2.svg'

const features = [
    'Flexible EMI Options',
    'Start with a Small Down Payment',
    'Secure Asset Delivery',
    'Powered by Real-Time Calculations',
];

const BuyCryptoEMI = () => {
    return (
        <div className="flex flex-col md:flex-row  py-12 bg-white">
            {/* Left Side - Image */}
            <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
                <img
                    src={Banner}
                    alt="Buy Crypto Screenshot"
                
                />
            </div>

            {/* Right Side - Text */}
            <div className="w-full md:w-2/3 mt-4  text-center md:text-left">
                <h2 className="text-[#65558F] text-xl md:text-[38px] font-semibold mb-3">
                  Track Crypto Prices in Real-Time
                </h2>
                <p className="text-[#65558F] mb-6 text-[23px]">
                    Stay ahead in the crypto market with live updates on top-performing <br/> assets like Bitcoin, Ethereum, Solana, and more. Monitor price  <br/> changes and trends instantly — all in one place.
                </p>



                {/* Button */}
                <button className="text-white text-[26px] mt-6 font-medium px-6 py-2 rounded shadow transition [background:linear-gradient(47.45deg,#A98891_0%,#9D4960_100%)] hover:opacity-90">
                    Start Tracking Now
                </button>

            </div>
        </div>
    );
};

export default BuyCryptoEMI;
