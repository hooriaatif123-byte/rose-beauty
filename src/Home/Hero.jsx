import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NaturalMakeup from 'assets/NaturalMakeup.jpg';

const sparkles = Array.from({ length: 6 });
const rotatingWords = ["Luxury", "Natural", "Cruelty-free"];

const Hero = ({ onShopClick }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;

    if (typing) {
      // Typing effect
      if (displayedText.length < rotatingWords[wordIndex].length) {
        timeout = setTimeout(() => {
          setDisplayedText(rotatingWords[wordIndex].slice(0, displayedText.length + 1));
        }, 150); // Typing speed
      } else {
        timeout = setTimeout(() => setTyping(false), 1000); // Pause before deleting
      }
    } else {
      // Deleting effect
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(rotatingWords[wordIndex].slice(0, displayedText.length - 1));
        }, 100); // Deleting speed
      } else {
        // Move to next word
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, typing, wordIndex]);

  return (
    <section className="relative bg-[#FDF6F0] h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      
      {/* Background Image */}
      <img
        src={NaturalMakeup}
        alt="Natural Makeup Kit"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#FDF6F0] via-transparent to-[#FDF6F0]"></div>

      {/* Sparkles */}
      {sparkles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            repeatDelay: Math.random() * 2,
            duration: 1 + Math.random(),
            delay: Math.random(),
          }}
          className="absolute bg-white rounded-full"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 80}%`,
            filter: 'blur(1px)',
          }}
        />
      ))}

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-serif italic text-[#A74F60] mb-4 drop-shadow-lg"
        >
          Redefine Your Glow ✨
        </motion.h1>

        {/* Typewriter Sub-heading */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl text-[#A74F60]/90 italic mb-6 w-full md:w-auto h-8 md:h-10 font-medium"
        >
          {displayedText}
          <span className="border-r-2 border-[#A74F60] ml-1 animate-blink"></span>
        </motion.p>

        <motion.button
          onClick={onShopClick}
          whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(209,108,121,0.6)' }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-[#E6A4A4] to-[#D16C79] text-white px-10 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-medium"
        >
          Shop Now
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
