import React from 'react';
import { motion } from 'framer-motion';

const Newsletter = () => (
  <section className="bg-[#FFEFF0] text-center">
    <motion.h2 className="text-3xl font-serif italic text-[#A74F60] mb-4">Join our beauty circle 💌</motion.h2>
    <input type="email" placeholder="Your email" className="px-4 py-2 rounded-full border border-[#D16C79] focus:outline-none focus:ring-2 focus:ring-[#D16C79] mb-4"/>
    <br />
    <button className="btn-primary">Subscribe</button>
  </section>
);

export default Newsletter;
