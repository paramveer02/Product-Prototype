import { motion } from "framer-motion";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCategoryPageProps {
  category: string;
  onClose: () => void;
}

interface ProductItem {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

const categoryProducts: Record<string, ProductItem[]> = {
  fruits: [
    {
      id: "1",
      name: "Organic Red Apples",
      price: "€4.99/kg",
      image: "https://images.unsplash.com/photo-1669999207738-fcdb7103a6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc2MjYzNzk4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Fresh, crisp, and naturally sweet",
    },
    {
      id: "2",
      name: "Purple Grapes",
      price: "€6.49/kg",
      image: "https://images.unsplash.com/photo-1416432969026-7e41a751ee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBncmFwZXN8ZW58MXx8fHwxNzYyNjM3OTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Sweet and juicy table grapes",
    },
  ],
  citrus: [
    {
      id: "3",
      name: "Fresh Oranges",
      price: "€3.99/kg",
      image: "https://images.unsplash.com/photo-1634781326658-8734696bb6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBjaXRydXMlMjBmcnVpdHxlbnwxfHx8fDE3NjI2Mzc5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Vitamin C packed citrus delight",
    },
  ],
  berries: [
    {
      id: "4",
      name: "Fresh Strawberries",
      price: "€7.99/box",
      image: "https://images.unsplash.com/photo-1655745570225-d92558d90e7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwc3RyYXdiZXJyaWVzfGVufDF8fHx8MTc2MjYzNzk4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Perfectly ripe and delicious",
    },
  ],
  vegetables: [
    {
      id: "5",
      name: "Organic Tomatoes",
      price: "€5.49/kg",
      image: "https://images.unsplash.com/photo-1560433802-62c9db426a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHRvbWF0b2VzJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NjI1NzczNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Sun-ripened and flavorful",
    },
    {
      id: "6",
      name: "Fresh Carrots",
      price: "€2.99/kg",
      image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHN8ZW58MXx8fHwxNzYyNjE3OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Crunchy and nutritious",
    },
  ],
  greens: [
    {
      id: "7",
      name: "Organic Lettuce",
      price: "€3.49/head",
      image: "https://images.unsplash.com/photo-1713082063917-59863809f007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxldHR1Y2V8ZW58MXx8fHwxNzYyNjM3OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Fresh and crispy greens",
    },
  ],
};

export const ProductCategoryPage = ({ category, onClose }: ProductCategoryPageProps) => {
  const products = categoryProducts[category] || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 overflow-y-auto"
      onClick={onClose}
    >
      <div className="min-h-screen py-20 px-4" onClick={(e) => e.stopPropagation()}>
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-16"
          >
            <motion.button
              onClick={onClose}
              className="absolute top-8 right-8 p-3 bg-green-900/50 hover:bg-green-800/50 rounded-full backdrop-blur-sm transition-colors"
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

            <h1 className="text-6xl md:text-8xl mb-4 bg-gradient-to-r from-green-300 via-emerald-200 to-teal-300 bg-clip-text text-transparent">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </h1>
            <p className="text-xl text-green-200">
              Discover our selection of fresh {category}
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="group"
              >
                <motion.div
                  className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 backdrop-blur-sm rounded-3xl overflow-hidden border border-green-400/20 hover:border-green-400/40 transition-all"
                  whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(134, 239, 172, 0.2)" }}
                >
                  {/* Product Image */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 to-transparent" />
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-2xl mb-2 text-green-100">
                      {product.name}
                    </h3>
                    <p className="text-green-300 mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl text-green-300">
                        {product.price}
                      </span>
                      <motion.button
                        className="px-6 py-3 bg-green-600 hover:bg-green-500 rounded-full text-white transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Add to Cart
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {products.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-green-300">
                Products coming soon in this category!
              </p>
            </motion.div>
          )}

          {/* Back to Tree Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <motion.button
              onClick={onClose}
              className="px-8 py-4 bg-green-900/50 hover:bg-green-800/50 rounded-full text-green-200 backdrop-blur-sm transition-colors border border-green-400/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Back to Tree
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
