import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';

export function AuthModal() {
  const { showAuthModal, closeAuthModal, authMode, signIn, signUp } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (authMode === 'signup') {
        const { error } = await signUp(email, password, fullName);
        if (error) setError(error.message);
      } else {
        const { error } = await signIn(email, password);
        if (error) setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setFullName('');
    setError('');
  };

  return (
    <AnimatePresence>
      {showAuthModal && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              closeAuthModal();
              resetForm();
            }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-kaizen-stone-900 rounded-2xl shadow-2xl z-50 p-8"
          >
            <button
              onClick={() => {
                closeAuthModal();
                resetForm();
              }}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">
                {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
                {authMode === 'login'
                  ? 'Sign in to your account to continue'
                  : 'Join us to start your journey'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800 border border-kaizen-stone-200 dark:border-kaizen-stone-700 focus:outline-none focus:ring-2 focus:ring-kaizen-sage-500"
                    required={authMode === 'signup'}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800 border border-kaizen-stone-200 dark:border-kaizen-stone-700 focus:outline-none focus:ring-2 focus:ring-kaizen-sage-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800 border border-kaizen-stone-200 dark:border-kaizen-stone-700 focus:outline-none focus:ring-2 focus:ring-kaizen-sage-500"
                  required
                  minLength={6}
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-600 dark:text-red-400"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 disabled:bg-kaizen-stone-400 text-white rounded-lg font-medium transition-colors"
              >
                {loading ? 'Processing...' : authMode === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-kaizen-stone-600 dark:text-kaizen-stone-400">
                {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              </span>
              <button
                onClick={() => {
                  useAuthStore.setState({
                    authMode: authMode === 'login' ? 'signup' : 'login',
                  });
                  resetForm();
                }}
                className="text-kaizen-sage-600 hover:text-kaizen-sage-700 font-medium"
              >
                {authMode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
