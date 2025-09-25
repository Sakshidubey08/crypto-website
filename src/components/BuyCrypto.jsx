import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import Banner from '../assets/Banner.svg'

const features = [
  'Flexible EMI Options',
  'Start with a Small Down Payment',
  'Secure Asset Delivery',
  'Powered by Real-Time Calculations',
];

const BuyCryptoEMI = () => {
  return (
    <div className="flex flex-col md:flex-row  py-12 bg-white">
      <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src={Banner}
          alt="Buy Crypto Screenshot"
          className="h-[596px]"
        />
      </div>

      {/* Right Side - Text */}
      <div className="w-full md:w-2/3 mt-8 text-center md:text-left">
        <h2 className="text-[#65558F] text-xl md:text-[38px] font-semibold mb-3">
          Buy Crypto Instantly, Pay Later with Ease
        </h2>
        <p className="text-[#65558F] mb-6 text-[23px]">
          Break your crypto purchase into smaller EMIs. Start with a down <br/> payment and own crypto today—powered by Bitzars’s secure <br/> BNPL system.
        </p>

        {/* Features */}
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center justify-center md:justify-start text-[23px] text-[#65558F]">
              <FaCheckCircle className="text-[#65558F]  mr-2" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Button */}
       <button className="text-white text-[26px] mt-6 font-medium px-6 py-2 rounded shadow transition [background:linear-gradient(47.45deg,#A98891_0%,#9D4960_100%)] hover:opacity-90">
  Buy Crypto on EMI
</button>

      </div>
    </div>
  );
};

export default BuyCryptoEMI;
