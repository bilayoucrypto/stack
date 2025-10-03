import { Link } from 'react-router-dom';
import { Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-kaizen-stone-900 border-t border-kaizen-stone-200 dark:border-kaizen-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-kaizen-sage-600 to-kaizen-earth-600 bg-clip-text text-transparent mb-4">
              KAIZEN
            </div>
            <p className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 mb-6 max-w-md">
              Embracing the philosophy of continuous improvement in every product.
              Experience modern e-commerce with a focus on quality, simplicity, and innovation.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 rounded-full bg-kaizen-stone-100 dark:bg-kaizen-stone-800 hover:bg-kaizen-sage-100 dark:hover:bg-kaizen-sage-900 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-kaizen-stone-100 dark:bg-kaizen-stone-800 hover:bg-kaizen-sage-100 dark:hover:bg-kaizen-sage-900 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-kaizen-stone-100 dark:bg-kaizen-stone-800 hover:bg-kaizen-sage-100 dark:hover:bg-kaizen-sage-900 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-kaizen-stone-100 dark:bg-kaizen-stone-800 hover:bg-kaizen-sage-100 dark:hover:bg-kaizen-sage-900 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/products"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/featured"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  Featured
                </Link>
              </li>
              <li>
                <Link
                  to="/new-arrivals"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping"
                  className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
                >
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-kaizen-stone-200 dark:border-kaizen-stone-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
              &copy; {new Date().getFullYear()} Kaizen Store. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/privacy"
                className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-kaizen-sage-600 to-kaizen-earth-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-4 text-white">
            <Mail className="w-5 h-5" />
            <p className="text-sm">
              Subscribe to our newsletter for exclusive offers and updates
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 placeholder:text-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
            />
            <button className="px-6 py-2 bg-white text-kaizen-sage-700 rounded-lg font-medium hover:bg-kaizen-stone-100 transition-colors text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
