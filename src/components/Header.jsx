
import React, { useState } from "react";
import { FaBell, FaCog, FaWallet } from "react-icons/fa";
import { BsSun } from "react-icons/bs";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import logo from '../assets/Logo.svg';
import report from '../assets/report.svg';
import bell from '../assets/bell.svg';
import sunny from '../assets/sunny.svg';
import profile from '../assets/profile.svg';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="w-full bg-[#F8F8F8] shadow-sm">
      <div className="mx-[22px] px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-8 sm:h-10" />
        </div>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-gray-600" style={{ fontFamily: 'Roboto' }}>
          <a href="#" className="text-[#64748B] text-base lg:text-[20px] hover:text-gray-900">Home</a>
          <a href="#" className="text-[#64748B] text-base lg:text-[20px] hover:text-gray-900">Market</a>
          <div className="relative group">
            <button className="text-[#64748B] text-base lg:text-[20px] flex items-center gap-1 hover:text-gray-900">
              Trade <FiChevronDown className="w-4 h-4 lg:w-5 lg:h-5" />
            </button>
          </div>
          <a href="#" className="text-[#64748B] text-base lg:text-[20px] hover:text-gray-900">BNPL</a>
        </nav>

        <div className="hidden md:flex items-center gap-2 lg:gap-4 text-gray-600">
          <img src={report} alt="Report" className="w-5 h-5 lg:w-6 lg:h-6" />
          <img src={bell} alt="Bell" className="w-5 h-5 lg:w-6 lg:h-6" />
          <img src={sunny} alt="Sunny" className="w-5 h-5 lg:w-6 lg:h-6" />
          <div className="cursor-pointer hover:text-gray-900 text-base lg:text-[20px]">Wallet</div>
          <div className="flex items-center gap-2 lg:gap-3">
            <span className="text-[#65558F] text-base lg:text-[20px]">Hi User</span>
            <img src={profile} alt="User" className="w-8 lg:w-10 rounded-full" />
          </div>
        </div>

        <button className="md:hidden text-gray-600 focus:outline-none" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#F8F8F8] border-t border-gray-200">
          <nav className="flex flex-col items-start gap-4 px-6 py-4 text-gray-600" style={{ fontFamily: 'Roboto' }}>
            <a href="#" className="text-[#64748B] text-base hover:text-gray-900">Home</a>
            <a href="#" className="text-[#64748B] text-base hover:text-gray-900">Market</a>
            <div className="relative">
              <button className="text-[#64748B] text-base flex items-center gap-1 hover:text-gray-900">
                Trade <FiChevronDown className="w-4 h-4" />
              </button>
            </div>
            <a href="#" className="text-[#64748B] text-base hover:text-gray-900">BNPL</a>
            <div className="flex items-center gap-2">
              <img src={report} alt="Report" className="w-5 h-5" />
              <img src={bell} alt="Bell" className="w-5 h-5" />
              <img src={sunny} alt="Sunny" className="w-5 h-5" />
              <div className="cursor-pointer hover:text-gray-900 text-base">Wallet</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#65558F] text-base">Hi User</span>
              <img src={profile} alt="User" className="w-8 rounded-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}