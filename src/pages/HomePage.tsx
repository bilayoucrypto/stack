import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase, Product } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { Product3DViewer } from '../components/Product3DViewer';

export function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('featured', true)
      .limit(8);

    if (!error && data) {
      setFeaturedProducts(data);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-kaizen-sage-50 via-kaizen-stone-50 to-kaizen-sand-50 dark:from-kaizen-stone-950 dark:via-kaizen-stone-900 dark:to-kaizen-sage-950" />

        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-kaizen-sage-300 dark:bg-kaizen-sage-800 rounded-full mix-blend-multiply filter blur-3xl animate-float" />
          <div className="absolute top-40 right-20 w-72 h-72 bg-kaizen-earth-300 dark:bg-kaizen-earth-800 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-kaizen-sand-300 dark:bg-kaizen-sand-800 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-kaizen-stone-800/80 backdrop-blur-sm rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4 text-kaizen-sage-600" />
                <span className="text-sm font-medium">Continuous Improvement</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-kaizen-sage-700 to-kaizen-earth-700 dark:from-kaizen-sage-400 dark:to-kaizen-earth-400 bg-clip-text text-transparent">
                  Kaizen
                </span>
                <br />
                The Art of Progress
              </h1>

              <p className="text-lg md:text-xl text-kaizen-stone-600 dark:text-kaizen-stone-300 mb-8 max-w-xl">
                Discover products that embody the philosophy of continuous improvement.
                Each item is carefully selected to enhance your daily journey.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 justify-center"
                  >
                    Explore Collection
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>

                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-white dark:bg-kaizen-stone-800 hover:bg-kaizen-stone-100 dark:hover:bg-kaizen-stone-700 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Learn More
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative h-[500px]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-kaizen-sage-400 to-kaizen-earth-400 rounded-3xl opacity-20 blur-3xl" />
              <div className="relative h-full rounded-3xl overflow-hidden bg-white/50 dark:bg-kaizen-stone-800/50 backdrop-blur-sm border border-kaizen-stone-200 dark:border-kaizen-stone-700">
                <Product3DViewer />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-kaizen-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Quality First',
                description: 'Every product is meticulously curated for excellence and durability',
              },
              {
                icon: Shield,
                title: 'Secure Shopping',
                description: 'Your data and transactions are protected with industry-leading security',
              },
              {
                icon: Sparkles,
                title: 'Constant Innovation',
                description: 'We continuously improve our selection and service for you',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center p-8 rounded-2xl bg-kaizen-stone-50 dark:bg-kaizen-stone-800 hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-kaizen-sage-500 to-kaizen-earth-500 rounded-2xl mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-kaizen-stone-600 dark:text-kaizen-stone-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-kaizen-stone-50 dark:bg-kaizen-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-kaizen-stone-600 dark:text-kaizen-stone-400 max-w-2xl mx-auto">
              Discover our hand-picked selection of products that embody quality and innovation
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-96 bg-kaizen-stone-200 dark:bg-kaizen-stone-800 rounded-2xl animate-pulse"
                />
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-kaizen-stone-600 dark:text-kaizen-stone-400">
                No products available yet. Check back soon!
              </p>
            </div>
          )}

          {featuredProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link to="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
                >
                  View All Products
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
