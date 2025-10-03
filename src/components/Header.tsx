import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Moon, Sun, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openCart, getItemCount } = useCartStore();
  const { user, openAuthModal, signOut } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const cartItemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 dark:bg-kaizen-stone-900/90 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-kaizen-sage-600 to-kaizen-earth-600 bg-clip-text text-transparent"
            >
              KAIZEN
            </motion.div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/products"
              className="text-sm font-medium hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
            >
              Products
            </Link>
            <Link
              to="/categories"
              className="text-sm font-medium hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
            >
              Categories
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
            >
              About
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-800 transition-colors"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <button
              className="p-2 rounded-full hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-800 transition-colors hidden md:block"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={openCart}
              className="relative p-2 rounded-full hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-800 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-kaizen-sage-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </button>

            {user ? (
              <div className="relative group">
                <button className="p-2 rounded-full hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-800 transition-colors">
                  <User className="w-5 h-5" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-kaizen-stone-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-700 rounded-t-lg"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 text-sm hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-700"
                  >
                    Orders
                  </Link>
                  <button
                    onClick={signOut}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-700 rounded-b-lg"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="hidden md:block px-4 py-2 text-sm font-medium bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-lg transition-colors"
              >
                Sign In
              </button>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-800 transition-colors"
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-kaizen-stone-900 border-t border-kaizen-stone-200 dark:border-kaizen-stone-800"
          >
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/products"
                className="block py-2 text-sm font-medium hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                to="/categories"
                className="block py-2 text-sm font-medium hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Categories
              </Link>
              <Link
                to="/about"
                className="block py-2 text-sm font-medium hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              {!user && (
                <button
                  onClick={() => {
                    openAuthModal('login');
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-4 py-2 text-sm font-medium bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-lg transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
