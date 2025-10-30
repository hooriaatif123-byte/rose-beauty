import React from 'react';
import { motion } from 'framer-motion';
import RoseLipTint from 'assets/RoseLipTint.jpg';
import GlowSerum from 'assets/GlowSerum.jpeg';
import VelvetBlush from 'assets/VelvetBlush.jpg';
import ShimmerHighlighter from 'assets/ShimmerHighlighter.jpg';

const bestSellers = [
  { id: 1, name: "Rose Lip Tint", price: 5500, image: RoseLipTint },
  { id: 2, name: "Glow Serum", price: 10000, image: GlowSerum },
  { id: 3, name: "Velvet Blush", price: 7500, image: VelvetBlush },
  { id: 4, name: "Shimmer Highlighter", price: 7000, image: ShimmerHighlighter },
];

const Products = () => {
  return (
    <section className="bg-[#FDF6F0] text-center py-20">
      <h2 className="text-4xl md:text-5xl font-serif italic text-[#A74F60] mb-12">
        Best Sellers
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-20">
        {bestSellers.map((p) => (
          <motion.div
            key={p.id}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-transform duration-300 flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >
            {/* Product Image */}
            <motion.img
              src={p.image}
              alt={p.name}
              className="w-full h-60 object-cover object-center"
              whileHover={{ scale: 1.05 }}
            />

            {/* Product Info */}
            <div className="p-5 text-center flex flex-col items-center">
              <h3 className="text-[#3B2A2A] font-medium text-lg mb-2">{p.name}</h3>
              <p className="text-[#D16C79] font-semibold mb-3">₨ {p.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Products;
