
import React from "react";

export default function EarnCard() {
  return (
    <div className="w-full mt-20 flex justify-center">
      <div className="md:px-64 sm:px-4  bg-[#5C3AE414] border border-purple-100 rounded-md shadow-sm text-center p-8 sm:p-4 md:p-6">
        {/* Title */}
      <h2 className="text-[61px] font-semibold mb-2 bg-gradient-to-b from-[#5D5080A3] to-[#5D5080] text-transparent bg-clip-text">
   Earn up to ₹ 101
 </h2>


         {/* Subtext */}
         <p className="text-[#5D5080B8] text-[29px]">
           Discover How Specific Cryptocurrencies Work <br />
           Get A Bit Of Each Crypto To Try Out For Yourself.
        </p>

        {/* Button */}
        <button className="mt-6 px-6 sm:px-4 py-3 sm:py-3 text-[26px] sm:text-lg md:text-xl font-medium text-white rounded-md transition-all shadow-md 
          [background:linear-gradient(47.45deg,#5C4695_0%,#8456FF_100%)]
          hover:[background:linear-gradient(47.45deg,#4a3780_0%,#6d3fcb_100%)]">
          Create Account
        </button>
      </div>
    </div>
  );
}