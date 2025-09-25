
import React from "react";
import Header from "./Header";
import check from '../assets/check.svg';
import image4 from '../assets/image5.png';

const CryptoBNPL = () => {
  return (
    <>
      <Header />
      <section className="w-full bg-white py-16">
        <div className=" flex flex-col sm:flex-col md:flex-row items-center justify-between px-6 sm:px-6 md:px-14">
          <div className="md:w-1/2 mb-10 md:mb-0 w-full">
            <h2
  style={{ fontFamily: 'Roboto' }}
  className="text-2xl sm:text-3xl md:text-[55px] md:leading-[65px] font-bold text-[#65558F] mb-4 text-center sm:text-center md:text-left"
>
  Invest in Crypto with <br />
  Buy Now Pay Later
</h2>

            <p className="text-[#65558F] font-normal text-base sm:text-lg md:text-[22px] leading-tight mb-6 text-center sm:text-center md:text-left">
              Buy Now, Pay Later – Split your crypto purchase into easy EMIs.<br />
              Start with a small down payment and gain access to top<br /> cryptocurrencies instantly.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center sm:justify-center md:justify-start">
              <button 
                className="text-white text-base sm:text-lg md:text-[20px] w-full sm:w-[200px] md:w-[237px] px-6 py-3 rounded-lg shadow-md transition [background:linear-gradient(47.45deg,#5C4695_0%,#8456FF_100%)] hover:opacity-90"
              >
                Start Using BNPL
              </button>
              <button 
                className="border border-[#65558F] text-base sm:text-lg md:text-[20px] w-full sm:w-[200px] md:w-[237px] hover:border-purple-700 hover:text-purple-700 text-[#65558F] px-6 py-3 rounded-lg transition"
              >
                How It Works
              </button>
            </div>

            <div className="flex items-center text-base sm:text-lg md:text-[20px] text-[#65558F] justify-center sm:justify-center md:justify-start">
              <img
                src={check}
                alt="Tickmark"
                className="w-5 sm:w-5 md:w-6 mr-2"
              />
              <span>Trusted by over 1M+ investors worldwide</span>
            </div>
          </div>

          <div className="md:w-1/2 relative flex justify-center w-full mt-8 sm:mt-8 md:mt-0">
            <img
              src={image4}
              alt="Background shape"
              className="h-[300px] sm:h-[400px] md:h-[500px] w-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default CryptoBNPL;