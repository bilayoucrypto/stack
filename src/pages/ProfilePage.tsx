import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Package, MapPin, Settings } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { Navigate } from 'react-router-dom';

export function ProfilePage() {
  const { user, profile, fetchProfile } = useAuthStore();

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-kaizen-stone-600 dark:text-kaizen-stone-400">
            Manage your account and view your activity
          </p>
        </motion.div>

        <div className="grid gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-kaizen-stone-900 rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-kaizen-sage-500 to-kaizen-earth-500 flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">
                  {profile?.full_name || 'Welcome'}
                </h2>
                <p className="text-kaizen-stone-600 dark:text-kaizen-stone-400">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800">
                <Package className="w-6 h-6 mb-2 text-kaizen-sage-600" />
                <div className="text-2xl font-bold mb-1">0</div>
                <div className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
                  Total Orders
                </div>
              </div>
              <div className="p-4 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800">
                <MapPin className="w-6 h-6 mb-2 text-kaizen-sage-600" />
                <div className="text-2xl font-bold mb-1">0</div>
                <div className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
                  Saved Addresses
                </div>
              </div>
              <div className="p-4 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800">
                <Settings className="w-6 h-6 mb-2 text-kaizen-sage-600" />
                <div className="text-2xl font-bold mb-1">Active</div>
                <div className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
                  Account Status
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-kaizen-stone-900 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold mb-6">Recent Orders</h3>
            <div className="text-center py-12 text-kaizen-stone-600 dark:text-kaizen-stone-400">
              No orders yet. Start shopping to see your order history here!
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
