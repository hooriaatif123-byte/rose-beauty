import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const CartModal = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 right-0 w-full sm:w-96 h-full bg-white shadow-2xl z-50 flex flex-col"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-5 border-b">
            <h3 className="text-xl font-semibold text-[#3B2A2A]">Your Cart</h3>
            <button onClick={onClose} className="text-2xl text-[#D16C79]">✕</button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <p className="text-[#B47B84] text-center">Your cart is empty</p>
            ) : (
              cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-3 bg-[#FDF8F7] rounded-xl p-3 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="text-[#3B2A2A] font-medium">{item.name}</h4>
                    <p className="text-[#D16C79]">₨ {item.price} x {item.quantity}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 font-bold text-xl"
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Checkout Section */}
          <div className="p-5 border-t bg-white sticky bottom-0 flex flex-col gap-3">
            <div className="flex justify-between text-[#3B2A2A] font-semibold">
              <span>Total:</span>
              <span>₨ {totalPrice}</span>
            </div>
            <button
              disabled={cartItems.length === 0}
              className={`w-full py-3 rounded-full text-white font-medium transition-all ${
                cartItems.length === 0
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#E6A4A4] to-[#D16C79] hover:shadow-lg'
              }`}
            >
              Checkout
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartModal;
