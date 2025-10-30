import React from 'react';
import { motion } from 'framer-motion';
import OurPhilosophy from 'assets/OurPhilosophy.jpg'; // updated image

const Philosophy = () => {
  return (
    <section className="bg-[#FFF4F5] py-20 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10">
      {/* Image */}
      <motion.div
        className="md:w-1/2 flex justify-center"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={OurPhilosophy}
          alt="Our Philosophy"
          className="rounded-2xl shadow-lg object-cover w-full max-h-96"
        />
      </motion.div>

      {/* Text */}
      <motion.div
        className="md:w-1/2 bg-white rounded-2xl p-8 shadow-md"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-serif italic text-[#A74F60] mb-6">
          Our Philosophy
        </h2>
        <p className="text-[#3E2C2C] text-lg leading-relaxed mb-4">
          At our brand, beauty means embracing your natural glow. We create
          cruelty-free, high-quality products that enhance your skin and
          celebrate individuality. Every ingredient is chosen for purity,
          sustainability, and effectiveness.
        </p>
        <p className="text-[#3E2C2C] text-lg leading-relaxed">
          From luxurious lip tints to radiant highlighters, our mission is to
          empower confidence, elegance, and timeless beauty in every product
          you choose.
        </p>
      </motion.div>
    </section>
  );
};

export default Philosophy;
