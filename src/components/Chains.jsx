
import React from 'react';
import coin1 from '../assets/coin-icon.svg';
import coin2 from '../assets/Group (2).svg';
import coin3 from '../assets/cryptocurrency-color_bnb.svg';
import coin4 from '../assets/Group (3).svg';
import coin5 from '../assets/coin2.svg';
import coin6 from '../assets/coin6.svg';
import coin7 from '../assets/coin7.svg';
import coin8 from '../assets/coin8.svg';
import image from '../assets/image.png';
import image2 from '../assets/Vector (1).png';

const CryptoLandingPage = () => {
    return (
        <div className="mt-36 bg-white flex items-center justify-center p-8 sm:p-6 xs:p-4 ">
            <div className="relative w-full max-w-4xl">
                {/* Floating Crypto Icons */}
                <div className="absolute inset-0 pointer-events-none hidden md:block">
                    {/* Top Left - Binance Coin */}
                    <div className="absolute top-0 left-12 rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin3} className='w-20' alt="Binance Coin" />
                    </div>

                    {/* Top Center Left - TRON */}
                    <div className="absolute top-[-64px] left-40 rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin4} className='w-20' alt="TRON" />
                    </div>

                    {/* Top Center - Bitcoin */}
                    <div className="absolute top-[-106px] left-[344px] transform -translate-x-1/2 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin1} className='w-20' alt="Bitcoin" />
                    </div>

                    {/* Top Center Right - Ethereum */}
                    <div className="absolute top-[-106px] left-[504px] rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin5} className='w-20' alt="Ethereum" />
                    </div>

                    {/* Top Right - Tether */}
                    <div className="absolute top-[-64px] right-[160px] rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin6} className='w-20' alt="Tether" />
                    </div>

                    {/* Middle Right - Custom X */}
                    <div className="absolute top-[12px] right-[44px] rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin7} className='w-20' alt="Custom X" />
                    </div>

                    {/* Bottom Right - Dogecoin */}
                    <div className="absolute bottom-20 right-20 top-[74px] right-[-24px] rounded-full flex items-center justify-center">
                        <img src={coin8} className='w-20' alt="Dogecoin" />
                    </div>

                    {/* Bottom Left - Dash */}
                    <div className="absolute bottom-32 left-[-32px] rounded-full flex items-center justify-center shadow-lg">
                        <img src={coin2} className='w-20' alt="Dash" />
                    </div>
                </div>

                {/* Main Content */}
                <div style={{ fontFamily: 'Roboto' }} className="text-center relative z-10">
                    <h1 className="text-[55px] text-[#65558F] font-bold mb-4 leading-tight xs:text-3xl pt-4 sm:text-4xl">
                        All the chains<br />
                        <span className="text-[#65558F]">that matter in one place</span>
                    </h1>

                   <p className="text-[#65558F] text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                         Explore top blockchains like Bitcoin, Ethereum, Cardano, and Solana—securely, scalably,
                         and innovatively networks shaping the future of crypto.
                  </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        {/* Google Play Button */}
                        <button
                            className="text-white px-6 py-3 rounded-lg flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl xs:px-4 xs:py-2 xs:gap-2 xs:w-full sm:w-auto"
                            style={{ background: "linear-gradient(47.45deg, #A98891 0%, #9D4960 100%)" }}
                        >
                            <div className="w-12 rounded-sm flex items-center justify-center xs:w-8">
                                <img src={image} alt="Google Play" className="w-full" />
                            </div>
                            <div className="text-left">
                                <div className="font-semibold text-[24px] xs:text-lg">Google Play</div>
                                <div className="text-[14px] text-gray-200 xs:text-xs">Download on the</div>
                            </div>
                        </button>

                        {/* Apple Store Button */}
                        <button
                            className="text-white px-6 py-3 rounded-lg flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl xs:px-4 xs:py-2 xs:gap-2 xs:w-full sm:w-auto"
                            style={{ background: "linear-gradient(47.45deg, #A98891 0%, #9D4960 100%)" }}
                        >
                            <div className="w-12 rounded-sm flex items-center justify-center xs:w-8">
                                <img src={image2} alt="App Store" className="w-full" />
                            </div>
                            <div className="text-left">
                                <div className="font-semibold text-[24px] xs:text-lg">App Store</div>
                                <div className="text-[14px] text-gray-200 xs:text-xs">Download on the</div>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Background decorative elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-60 xs:w-1.5 xs:h-1.5"></div>
                    <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-purple-400 rounded-full opacity-60"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-green-400 rounded-full opacity-60 xs:w-1 xs:h-1"></div>
                </div>
            </div>
        </div>
    );
};

export default CryptoLandingPage;