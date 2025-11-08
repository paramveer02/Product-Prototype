import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const ShoppingCart = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [itemCount] = useState(0);

  return (
    <>
      {/* Cart Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-24 right-8 z-40 p-4 bg-green-900/50 backdrop-blur-sm rounded-full border border-green-400/30 hover:bg-green-800/50 transition-colors"
        whileHover={{ scale: 1.1, boxShadow: "0 10px 30px rgba(134, 239, 172, 0.3)" }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <svg
          className="w-6 h-6 text-green-200"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        
        {/* Item Count Badge */}
        {itemCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-xs text-white"
          >
            {itemCount}
          </motion.div>
        )}
      </motion.button>

      {/* Cart Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-gradient-to-br from-green-950 to-emerald-950 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-full flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-green-400/20">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl text-green-100">Shopping Cart</h2>
                    <motion.button
                      onClick={() => setIsOpen(false)}
                      className="p-2 hover:bg-green-900/50 rounded-full transition-colors"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg
                        className="w-6 h-6 text-green-200"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </motion.button>
                  </div>
                </div>

                {/* Empty Cart State */}
                <div className="flex-1 flex items-center justify-center p-8">
                  <div className="text-center">
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <svg
                        className="w-24 h-24 mx-auto mb-4 text-green-400/30"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </motion.div>
                    <p className="text-xl text-green-300 mb-2">Your cart is empty</p>
                    <p className="text-green-400/70">
                      Click on items from the tree to add them!
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-green-400/20">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg text-green-200">Total:</span>
                    <span className="text-2xl text-green-100">€0.00</span>
                  </div>
                  <motion.button
                    className="w-full py-4 bg-green-600 hover:bg-green-500 rounded-full text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={itemCount === 0}
                  >
                    Checkout
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
