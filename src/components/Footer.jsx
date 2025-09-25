
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import logo from '../assets/Logo.svg';
import rec from '../assets/Rectangle 95.svg';
import rec2 from '../assets/Rectangle 97.svg';

export default function Footer() {
  return (
    <footer className="relative bg-white mt-8 md:mt-12 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-10 sm:h-12" />
        </div>

        {/* Description */}
        <p className="text-[#65558F] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl">
          Experience seamless trading with our advanced platform. Access global
          markets, trade cryptocurrencies, stocks, and more with professional
          tools and real-time data.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-base sm:text-lg">
        <div>
          <h4 className="text-[#64748B] mb-3 font-medium">Company</h4>
          <ul className="space-y-2 text-gray-500">
            <li><a href="#" className="hover:text-[#65558F]">Support</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Product</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Info Hub</a></li>
          </ul>
        </div>

       
        <div>
          <h4 className="text-[#64748B] mb-3 font-medium">About us</h4>
          <ul className="space-y-2 text-gray-500">
            <li><a href="#" className="hover:text-[#65558F]">KYC Policy</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Support Center</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Terms of Use</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Privacy Policy</a></li>
          </ul>
        </div>

    
        <div>
          <h4 className="text-[#64748B] mb-3 font-medium">Partners</h4>
          <ul className="space-y-2 text-gray-500">
            <li><a href="#" className="hover:text-[#65558F]">Fees</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Disclaimer</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Blog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#64748B] mb-3 font-medium">More</h4>
          <ul className="space-y-2 text-gray-500">
            <li><a href="#" className="hover:text-[#65558F]">Referral & Reward</a></li>
            <li><a href="#" className="hover:text-[#65558F]">News</a></li>
            <li><a href="#" className="hover:text-[#65558F]">Announcements</a></li>
          </ul>
        </div>
      </div>

      <div className="relative pt-8">
        <div className="absolute bottom-0 left-0 w-full">
          <img
            src={rec2}
            alt="Wave Background"
            className="w-full object-cover z-0"
          />
          <img
            src={rec}
            alt="Wave Background"
            className="w-full object-cover -mt-16 sm:-mt-20 md:-mt-32 z-10"
          />
        </div>

        <div className="relative z-20 flex flex-col sm:flex-row  items-center py-6 px-4 sm:px-8">
          {/* Social Icons */}
          <div className="flex space-x-4 mb-4 sm:mb-0">
            <a href="#" className="text-white hover:text-purple-200">
              <FaFacebookF size={16} className="sm:h-18" />
            </a>
            <a href="#" className="text-white hover:text-purple-200">
              <FaTwitter size={16} className="sm:h-18" />
            </a>
            <a href="#" className="text-white hover:text-purple-200">
              <FaLinkedinIn size={16} className="sm:h-18" />
            </a>
            <a href="#" className="text-white hover:text-purple-200">
              <FaInstagram size={16} className="sm:h-18" />
            </a>
            <a href="#" className="text-white hover:text-purple-200">
              <FaYoutube size={16} className="sm:h-18" />
            </a>
          </div>

          <p className="text-white md:pl-96 text-sm sm:text-base text-center sm:text-right">
            © 2025 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}