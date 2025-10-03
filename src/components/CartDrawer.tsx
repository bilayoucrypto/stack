import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { Link } from 'react-router-dom';

export function CartDrawer() {
  const { isOpen, closeCart, items, updateQuantity, removeItem, getTotal } = useCartStore();
  const { user, openAuthModal } = useAuthStore();
  const total = getTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-kaizen-stone-900 shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-kaizen-stone-200 dark:border-kaizen-stone-800">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Shopping Cart
              </h2>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-kaizen-stone-300 dark:text-kaizen-stone-700 mb-4" />
                  <p className="text-lg font-medium mb-2">Your cart is empty</p>
                  <p className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 mb-6">
                    Add some products to get started
                  </p>
                  <button
                    onClick={closeCart}
                    className="px-6 py-3 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-lg transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex gap-4 p-4 bg-kaizen-stone-50 dark:bg-kaizen-stone-800 rounded-lg"
                    >
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm mb-1 truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 mb-2">
                          ${item.product.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-700 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-700 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-kaizen-stone-200 dark:border-kaizen-stone-800 p-6 space-y-4">
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                {user ? (
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="block w-full px-6 py-3 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-lg text-center font-medium transition-colors"
                  >
                    Proceed to Checkout
                  </Link>
                ) : (
                  <button
                    onClick={() => {
                      closeCart();
                      openAuthModal('login');
                    }}
                    className="w-full px-6 py-3 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-lg font-medium transition-colors"
                  >
                    Sign In to Checkout
                  </button>
                )}

                <button
                  onClick={closeCart}
                  className="w-full px-6 py-3 border border-kaizen-stone-300 dark:border-kaizen-stone-700 hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-800 rounded-lg font-medium transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
