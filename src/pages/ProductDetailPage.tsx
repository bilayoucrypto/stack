import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, ChevronLeft, Package, Shield, RotateCcw } from 'lucide-react';
import { supabase, Product } from '../lib/supabase';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { Product3DViewer } from '../components/Product3DViewer';

export function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCartStore();
  const { user, openAuthModal } = useAuthStore();

  useEffect(() => {
    if (slug) fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (data) setProduct(data);
    setLoading(false);
  };

  const handleAddToCart = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    if (product) {
      await addItem(product.id, quantity);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="animate-pulse text-lg">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Link
          to="/products"
          className="px-6 py-3 bg-kaizen-sage-600 text-white rounded-lg hover:bg-kaizen-sage-700 transition-colors"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const images = [product.image_url, ...(product.images as string[])].filter(Boolean);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-kaizen-stone-600 dark:text-kaizen-stone-400 hover:text-kaizen-sage-600 dark:hover:text-kaizen-sage-400 mb-8 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-2xl overflow-hidden bg-kaizen-stone-100 dark:bg-kaizen-stone-800"
            >
              {product.model_3d_url ? (
                <Product3DViewer />
              ) : (
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              )}
            </motion.div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-kaizen-sage-600'
                        : 'border-transparent hover:border-kaizen-stone-300'
                    }`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating!)
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-kaizen-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
                    {product.rating.toFixed(1)} ({product.review_count} reviews)
                  </span>
                </div>
              )}

              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
                {product.compare_at_price && (
                  <span className="text-2xl text-kaizen-stone-500 line-through">
                    ${product.compare_at_price.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-kaizen-stone-600 dark:text-kaizen-stone-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-t border-kaizen-stone-200 dark:border-kaizen-stone-800 pt-6">
              <div className="flex items-center gap-4 mb-6">
                <label className="font-medium">Quantity:</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg bg-kaizen-stone-100 dark:bg-kaizen-stone-800 hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-700 transition-colors flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 rounded-lg bg-kaizen-stone-100 dark:bg-kaizen-stone-800 hover:bg-kaizen-stone-200 dark:hover:bg-kaizen-stone-700 transition-colors flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-kaizen-stone-600 dark:text-kaizen-stone-400">
                  {product.stock} in stock
                </span>
              </div>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 px-8 py-4 bg-kaizen-sage-600 hover:bg-kaizen-sage-700 disabled:bg-kaizen-stone-400 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-4 border-2 border-kaizen-sage-600 text-kaizen-sage-600 rounded-xl hover:bg-kaizen-sage-50 dark:hover:bg-kaizen-sage-950 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-kaizen-stone-200 dark:border-kaizen-stone-800">
              <div className="text-center p-4 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800">
                <Package className="w-6 h-6 mx-auto mb-2 text-kaizen-sage-600" />
                <div className="text-sm font-medium">Free Shipping</div>
                <div className="text-xs text-kaizen-stone-600 dark:text-kaizen-stone-400">On orders over $50</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800">
                <Shield className="w-6 h-6 mx-auto mb-2 text-kaizen-sage-600" />
                <div className="text-sm font-medium">Secure Payment</div>
                <div className="text-xs text-kaizen-stone-600 dark:text-kaizen-stone-400">100% protected</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-kaizen-stone-50 dark:bg-kaizen-stone-800">
                <RotateCcw className="w-6 h-6 mx-auto mb-2 text-kaizen-sage-600" />
                <div className="text-sm font-medium">Easy Returns</div>
                <div className="text-xs text-kaizen-stone-600 dark:text-kaizen-stone-400">30-day policy</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
