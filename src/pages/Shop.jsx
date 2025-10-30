import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RoseGlowBlush from 'assets/RoseGlowBlush.webp';
import VelvetLipTint from 'assets/VelvetLipTint.webp';
import GlowSerum from 'assets/GlowSerum.jpeg';
import VelvetBlush from 'assets/VelvetBlush.jpg';
import RoseLipTint from 'assets/RoseLipTint.jpg';
import ShimmerHighlighter from 'assets/ShimmerHighlighter.jpg';
import RadiantSkinFoundation from 'assets/RadiantSkinFoundation.jpg';

const products = [
  { id: 1, name: "Rose Glow Blush", type: "Face", price: 5500, image: RoseGlowBlush },
  { id: 2, name: "Velvet Lip Tint", type: "Lip", price: 4800, image: VelvetLipTint },
  { id: 3, name: "Glow Serum", type: "Skin", price: 10000, image: GlowSerum },
  { id: 4, name: "Velvet Blush", type: "Face", price: 7500, image: VelvetBlush },
  { id: 5, name: "Rose Lip Tint", type: "Lip", price: 5200, image: RoseLipTint },
  { id: 6, name: "Shimmer Highlighter", type: "Face", price: 7000, image: ShimmerHighlighter },
  { id: 7, name: "Radiant Skin Foundation", type: "Skin", price: 9500, image: RadiantSkinFoundation },
];

const Shop = () => {
  const [filter, setFilter] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = filter === "All" ? products : products.filter(p => p.type === filter);

  const addToCart = (product) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    setCartOpen(true); // open cart automatically
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="bg-[#FDF6F0] text-center py-20 relative">
      <h2 className="text-4xl md:text-5xl font-serif italic text-[#A74F60] mb-12">
        Shop Our Collection
      </h2>

      {/* Filter Buttons */}
      <div className="flex justify-center flex-wrap gap-4 mb-14">
        {["All", "Lip", "Face", "Skin"].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full border font-medium transition-all duration-300 ${
              filter === cat
                ? "bg-gradient-to-r from-[#E6A4A4] to-[#D16C79] text-white shadow-lg"
                : "border-[#D16C79] text-[#B47B84] hover:bg-[#F3C5C5] hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 px-6 md:px-20">
        {filteredProducts.map((p) => (
          <motion.div
            key={p.id}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-transform duration-300 flex flex-col items-center"
            whileHover={{ scale: 1.05 }}
          >
            <motion.img
              src={p.image}
              alt={p.name}
              className="w-full h-60 object-cover object-center"
              whileHover={{ scale: 1.05 }}
            />

            <div className="p-5 text-center flex flex-col items-center">
              <h3 className="text-[#3B2A2A] font-medium text-lg mb-2">{p.name}</h3>
              <p className="text-[#D16C79] font-semibold mb-3">₨ {p.price}</p>
              <button
                onClick={() => addToCart(p)}
                className="px-6 py-2 bg-gradient-to-r from-[#E6A4A4] to-[#D16C79] text-white rounded-full shadow-md hover:shadow-xl transition-all"
              >
                Add to Cart 🛒
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed top-0 right-0 w-80 md:w-96 h-full bg-white shadow-2xl z-50 flex flex-col">
          <div className="flex justify-between items-center p-6 border-b">
            <h3 className="text-xl font-semibold">Your Cart</h3>
            <button onClick={() => setCartOpen(false)} className="text-2xl">✕</button>
          </div>

          {/* Cart Items Scrollable */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <p className="text-[#B47B84]">Cart is empty</p>
            ) : (
              cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center bg-[#FDF8F7] p-3 rounded-xl shadow-sm">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1 px-3 text-left">
                    <h4 className="text-[#3B2A2A] font-medium">{item.name}</h4>
                    <p className="text-[#D16C79]">₨ {item.price} x {item.quantity}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-bold">×</button>
                </div>
              ))
            )}
          </div>

          {/* Total + Checkout always visible */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t bg-white">
              <p className="text-[#3B2A2A] font-semibold mb-3">Total: ₨ {totalPrice}</p>
              <button
                onClick={() => alert(`Proceeding to checkout! Total: ₨ ${totalPrice}`)}
                className="w-full px-4 py-2 bg-gradient-to-r from-[#E6A4A4] to-[#D16C79] text-white font-medium rounded-full shadow-md hover:shadow-xl transition-all"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Shop;
