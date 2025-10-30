import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="text-[#3B2A2A] py-10 px-6 md:px-20 border-t border-[#E5D3D1]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-serif italic font-semibold tracking-wide">
            Rosé Beauty
          </h2>
          <p className="text-sm text-[#6B4E4E] mt-2">
            Redefining elegance — one brush at a time.
          </p>
        </div>

        <div className="flex gap-4 text-[#6B4E4E]">
          <a href="#" className="hover:text-[#D16C79] transition-all duration-300"><FaFacebookF size={18} /></a>
          <a href="#" className="hover:text-[#D16C79] transition-all duration-300"><FaInstagram size={18} /></a>
          <a href="#" className="hover:text-[#D16C79] transition-all duration-300"><FaTwitter size={18} /></a>
          <a href="#" className="hover:text-[#D16C79] transition-all duration-300"><FaEnvelope size={18} /></a>
        </div>
      </div>

      <div className="text-center text-sm text-[#A77D7A] mt-8 border-t border-[#E5D3D1] pt-4">
        © {new Date().getFullYear()} Rosé Beauty. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
