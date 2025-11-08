import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProductCategoryPage } from "./ProductCategoryPage";

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  position: { top: string; left: string };
  rotation: number;
  size: number;
}

const products: Product[] = [
  {
    id: "1",
    name: "Fresh Apples",
    category: "fruits",
    image: "https://images.unsplash.com/photo-1669999207738-fcdb7103a6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc2MjYzNzk4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "25%", left: "28%" },
    rotation: -15,
    size: 80,
  },
  {
    id: "2",
    name: "Organic Oranges",
    category: "citrus",
    image: "https://images.unsplash.com/photo-1634781326658-8734696bb6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBjaXRydXMlMjBmcnVpdHxlbnwxfHx8fDE3NjI2Mzc5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "30%", left: "65%" },
    rotation: 10,
    size: 85,
  },
  {
    id: "3",
    name: "Fresh Strawberries",
    category: "berries",
    image: "https://images.unsplash.com/photo-1655745570225-d92558d90e7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwc3RyYXdiZXJyaWVzfGVufDF8fHx8MTc2MjYzNzk4OHww&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "45%", left: "20%" },
    rotation: 5,
    size: 75,
  },
  {
    id: "4",
    name: "Purple Grapes",
    category: "fruits",
    image: "https://images.unsplash.com/photo-1416432969026-7e41a751ee1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBncmFwZXN8ZW58MXx8fHwxNzYyNjM3OTg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "35%", left: "72%" },
    rotation: -8,
    size: 70,
  },
  {
    id: "5",
    name: "Fresh Tomatoes",
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1560433802-62c9db426a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHRvbWF0b2VzJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NjI1NzczNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "48%", left: "48%" },
    rotation: 12,
    size: 78,
  },
  {
    id: "6",
    name: "Organic Carrots",
    category: "vegetables",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHN8ZW58MXx8fHwxNzYyNjE3OTE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "52%", left: "58%" },
    rotation: -20,
    size: 72,
  },
  {
    id: "7",
    name: "Green Lettuce",
    category: "greens",
    image: "https://images.unsplash.com/photo-1713082063917-59863809f007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxldHR1Y2V8ZW58MXx8fHwxNzYyNjM3OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "42%", left: "38%" },
    rotation: 18,
    size: 68,
  },
  {
    id: "8",
    name: "Fresh Apples",
    category: "fruits",
    image: "https://images.unsplash.com/photo-1669999207738-fcdb7103a6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBhcHBsZSUyMGZydWl0fGVufDF8fHx8MTc2MjYzNzk4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    position: { top: "38%", left: "55%" },
    rotation: -12,
    size: 76,
  },
];

export const InteractiveTreeSection = () => {
  const [fallingProducts, setFallingProducts] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const handleProductClick = (product: Product) => {
    // Add to falling products
    setFallingProducts((prev) => [...prev, product.id]);

    // Simulate navigation after animation
    setTimeout(() => {
      setSelectedCategory(product.category);
      // In a real app, this would use React Router
      console.log(`Navigating to ${product.category} category page`);
    }, 1200);

    // Remove from falling products after animation
    setTimeout(() => {
      setFallingProducts((prev) => prev.filter((id) => id !== product.id));
    }, 2000);
  };

  return (
    <section
      id="tree"
      className="relative min-h-screen bg-gradient-to-br from-green-950 via-emerald-900 to-teal-900 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-green-300/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -20,
            }}
            animate={{
              y: window.innerHeight + 20,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Animated Butterflies */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`butterfly-${i}`}
            className="absolute"
            initial={{
              x: -100,
              y: Math.random() * window.innerHeight * 0.6 + 100,
            }}
            animate={{
              x: window.innerWidth + 100,
              y: [
                Math.random() * window.innerHeight * 0.6 + 100,
                Math.random() * window.innerHeight * 0.6 + 150,
                Math.random() * window.innerHeight * 0.6 + 100,
              ],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "easeInOut",
            }}
          >
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-yellow-300/60"
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                fill="currentColor"
                d="M12 2c-1.1 0-2 .9-2 2 0 .7.4 1.4 1 1.7V7H9c-1.1 0-2 .9-2 2v1.5c-1.8.3-3 1.8-3 3.5s1.2 3.2 3 3.5V19c0 1.1.9 2 2 2h2v-1.3c.6.3 1.3.5 2 .5s1.4-.2 2-.5V21h2c1.1 0 2-.9 2-2v-1.5c1.8-.3 3-1.8 3-3.5s-1.2-3.2-3-3.5V9c0-1.1-.9-2-2-2h-2V5.7c.6-.3 1-1 1-1.7 0-1.1-.9-2-2-2z"
              />
            </motion.svg>
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-6xl md:text-8xl mb-6 bg-gradient-to-r from-green-300 via-emerald-200 to-teal-300 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Miti sé
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover our farm-fresh products. Click on any fruit or vegetable to explore!
          </motion.p>
        </motion.div>

        {/* Interactive Tree Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative w-full max-w-6xl mx-auto h-[800px]"
        >
          {/* Tree Background SVG */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1.5,
                delay: 0.5,
                type: "spring",
                stiffness: 50,
              }}
              className="relative w-full h-full"
            >
              {/* Tree Trunk */}
              <svg
                viewBox="0 0 800 800"
                className="w-full h-full drop-shadow-2xl"
                style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }}
              >
                {/* Trunk */}
                <rect
                  x="360"
                  y="500"
                  width="80"
                  height="300"
                  fill="#4a3728"
                  rx="10"
                />
                <rect
                  x="370"
                  y="500"
                  width="30"
                  height="300"
                  fill="#5a4738"
                  rx="5"
                />

                {/* Main Canopy - Large Circle */}
                <ellipse
                  cx="400"
                  cy="350"
                  rx="300"
                  ry="280"
                  fill="url(#treeGradient)"
                  opacity="0.95"
                />

                {/* Left Branch Extension */}
                <ellipse
                  cx="200"
                  cy="380"
                  rx="140"
                  ry="130"
                  fill="url(#treeGradient2)"
                  opacity="0.9"
                />

                {/* Right Branch Extension */}
                <ellipse
                  cx="600"
                  cy="380"
                  rx="140"
                  ry="130"
                  fill="url(#treeGradient2)"
                  opacity="0.9"
                />

                {/* Top Highlight */}
                <ellipse
                  cx="400"
                  cy="280"
                  rx="180"
                  ry="160"
                  fill="url(#treeGradient3)"
                  opacity="0.85"
                />

                {/* Gradient Definitions */}
                <defs>
                  <radialGradient id="treeGradient">
                    <stop offset="0%" stopColor="#2d5f3f" />
                    <stop offset="50%" stopColor="#1e4d2b" />
                    <stop offset="100%" stopColor="#0f3a1a" />
                  </radialGradient>
                  <radialGradient id="treeGradient2">
                    <stop offset="0%" stopColor="#3a7052" />
                    <stop offset="100%" stopColor="#1e4d2b" />
                  </radialGradient>
                  <radialGradient id="treeGradient3">
                    <stop offset="0%" stopColor="#4a9068" />
                    <stop offset="100%" stopColor="#2d5f3f" />
                  </radialGradient>
                </defs>

                {/* Leaves Details */}
                {[...Array(30)].map((_, i) => (
                  <circle
                    key={i}
                    cx={200 + Math.random() * 400}
                    cy={200 + Math.random() * 300}
                    r={10 + Math.random() * 20}
                    fill={`rgba(${45 + Math.random() * 40}, ${95 + Math.random() * 50}, ${63 + Math.random() * 30}, 0.6)`}
                  />
                ))}
              </svg>

              {/* Products on Tree */}
              <AnimatePresence>
                {products.map((product) => {
                  const isFalling = fallingProducts.includes(product.id);
                  const isHovered = hoveredProduct === product.id;

                  return (
                    <motion.div
                      key={product.id}
                      className="absolute cursor-pointer"
                      style={{
                        top: product.position.top,
                        left: product.position.left,
                        width: `${product.size}px`,
                        height: `${product.size}px`,
                      }}
                      initial={{
                        scale: 0,
                        rotate: product.rotation,
                        opacity: 0,
                      }}
                      animate={
                        isFalling
                          ? {
                              y: window.innerHeight,
                              x: Math.random() * 100 - 50,
                              rotate: product.rotation + Math.random() * 720,
                              opacity: [1, 1, 0.5, 0],
                              scale: [1, 1.1, 0.9, 0.7],
                            }
                          : {
                              scale: isHovered ? 1.15 : 1,
                              rotate: isHovered
                                ? product.rotation + 5
                                : product.rotation,
                              opacity: 1,
                              y: 0,
                            }
                      }
                      whileInView={{
                        scale: 1,
                        opacity: 1,
                      }}
                      viewport={{ once: true }}
                      transition={
                        isFalling
                          ? {
                              duration: 1.5,
                              ease: [0.34, 1.56, 0.64, 1],
                              times: [0, 0.3, 0.7, 1],
                            }
                          : {
                              duration: 0.6,
                              delay: Math.random() * 0.5 + 0.8,
                              type: "spring",
                              stiffness: 200,
                            }
                      }
                      onClick={() => handleProductClick(product)}
                      onMouseEnter={() => setHoveredProduct(product.id)}
                      onMouseLeave={() => setHoveredProduct(null)}
                      whileHover={{
                        zIndex: 50,
                      }}
                    >
                      <motion.div
                        className="relative w-full h-full"
                        animate={{
                          y: isHovered ? 0 : [0, -8, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {/* Glow Effect */}
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          animate={{
                            boxShadow: isHovered
                              ? "0 0 30px rgba(255, 255, 255, 0.6), 0 0 60px rgba(134, 239, 172, 0.4)"
                              : "0 0 15px rgba(255, 255, 255, 0.3)",
                          }}
                          transition={{ duration: 0.3 }}
                        />

                        {/* Product Image */}
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover rounded-full shadow-2xl ring-4 ring-white/30"
                        />

                        {/* Shine Effect */}
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)",
                          }}
                          animate={{
                            opacity: isHovered ? 0.8 : 0.4,
                          }}
                        />

                        {/* Hover Label */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.8 }}
                              animate={{ opacity: 1, y: -50, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.8 }}
                              className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-green-900 px-4 py-2 rounded-full shadow-xl pointer-events-none"
                            >
                              <span className="font-medium">{product.name}</span>
                              <motion.div
                                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-white rotate-45"
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Ground */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-800 via-emerald-700 to-green-800 rounded-full shadow-2xl"
          />
        </motion.div>

        {/* Category Navigation - Full Product Page */}
        <AnimatePresence>
          {selectedCategory && (
            <ProductCategoryPage
              category={selectedCategory}
              onClose={() => setSelectedCategory(null)}
            />
          )}
        </AnimatePresence>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 bg-green-900/50 backdrop-blur-sm px-8 py-4 rounded-full border border-green-400/30">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <svg
                className="w-6 h-6 text-green-300"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
            </motion.div>
            <span className="text-green-100 text-lg">
              Click on any fruit or vegetable to see it fall and explore the category!
            </span>
          </div>
        </motion.div>
      </div>

      {/* Ambient Lighting Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>
    </section>
  );
};
