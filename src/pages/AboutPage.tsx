import { motion } from 'framer-motion';
import { Heart, Target, Users } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">About Kaizen</h1>
          <p className="text-xl text-kaizen-stone-600 dark:text-kaizen-stone-400">
            Embracing continuous improvement in everything we do
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              description: 'To provide products that inspire and enable continuous improvement in daily life.',
            },
            {
              icon: Heart,
              title: 'Our Values',
              description: 'Quality, simplicity, and mindful design guide every decision we make.',
            },
            {
              icon: Users,
              title: 'Our Community',
              description: 'Building a community of individuals dedicated to personal growth and excellence.',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="text-center p-6 rounded-2xl bg-white dark:bg-kaizen-stone-900"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-kaizen-sage-500 to-kaizen-earth-500 rounded-2xl mb-4">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-kaizen-stone-600 dark:text-kaizen-stone-400">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="prose dark:prose-invert max-w-none"
        >
          <h2 className="text-3xl font-bold mb-4">The Philosophy of Kaizen</h2>
          <p className="text-lg leading-relaxed mb-6">
            Kaizen, the Japanese philosophy of continuous improvement, is more than just a business strategy—it's a way of life.
            At Kaizen Store, we believe that small, consistent improvements lead to extraordinary results.
          </p>
          <p className="text-lg leading-relaxed">
            Every product in our collection has been carefully selected to embody this philosophy. From innovative designs
            to sustainable materials, each item represents our commitment to quality and continuous enhancement.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
