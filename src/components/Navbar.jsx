import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import CartModal from './CartModal'; // cart modal component
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = ({ onHomeClick, onShopClick, onPhilosophyClick, onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`flex justify-between items-center px-6 md:px-10 py-4 fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-md' : 'bg-white shadow-sm'
        }`}
      >
        {/* Logo */}
        <h1
          onClick={onHomeClick}
          className="text-2xl md:text-3xl font-serif italic text-[#B47B84] cursor-pointer"
        >
          Rosé Beauty
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-[#3B2A2A] font-medium items-center">
          <li onClick={onHomeClick} className="hover:text-[#D16C79] cursor-pointer transition">Home</li>
          <li onClick={onShopClick} className="hover:text-[#D16C79] cursor-pointer transition">Shop</li>
          <li onClick={onPhilosophyClick} className="hover:text-[#D16C79] cursor-pointer transition">Philosophy</li>
          <li onClick={onContactClick} className="hover:text-[#D16C79] cursor-pointer transition">Contact</li>

          {/* Cart Icon */}
          <li
            className="relative cursor-pointer"
            onClick={() => setCartOpen(true)}
          >
            <FaShoppingCart className="text-2xl text-[#B47B84]" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#D16C79] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl text-[#B47B84] focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-white shadow-lg md:hidden animate-fadeIn">
            <ul className="flex flex-col items-center gap-4 py-6 text-[#3B2A2A] font-medium">
              <li onClick={() => { onHomeClick(); setMenuOpen(false); }} className="hover:text-[#D16C79] cursor-pointer transition">Home</li>
              <li onClick={() => { onShopClick(); setMenuOpen(false); }} className="hover:text-[#D16C79] cursor-pointer transition">Shop</li>
              <li onClick={() => { onPhilosophyClick(); setMenuOpen(false); }} className="hover:text-[#D16C79] cursor-pointer transition">Philosophy</li>
              <li onClick={() => { onContactClick(); setMenuOpen(false); }} className="hover:text-[#D16C79] cursor-pointer transition">Contact</li>

              {/* Mobile Cart */}
              <li
                className="relative cursor-pointer flex items-center gap-2"
                onClick={() => { setCartOpen(true); setMenuOpen(false); }}
              >
                <FaShoppingCart /> Cart
                {totalItems > 0 && (
                  <span className="ml-1 bg-[#D16C79] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Cart Modal */}
      <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
