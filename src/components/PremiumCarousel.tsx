import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

const products = [
  {
    id: 1,
    title: 'Heritage Tomatoes',
    subtitle: 'Vine-Ripened Excellence',
    description: 'Sun-kissed tomatoes bursting with flavor, grown using traditional farming methods',
    image: 'https://images.unsplash.com/photo-1757332334678-e76d258c49c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdG9tYXRvZXMlMjBmcmVzaHxlbnwxfHx8fDE3NjI2MzkzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-red-900/20 to-orange-900/20',
  },
  {
    id: 2,
    title: 'Rainbow Carrots',
    subtitle: 'Farm Fresh Daily',
    description: 'Crisp, colorful carrots rich in nutrients and natural sweetness',
    image: 'https://images.unsplash.com/photo-1717959159782-98c42b1d4f37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc2MjYzOTM2MHww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-orange-900/20 to-amber-900/20',
  },
  {
    id: 3,
    title: 'Fresh Greens',
    subtitle: 'Garden Fresh',
    description: 'Tender leafy greens harvested at peak freshness for maximum nutrition',
    image: 'https://images.unsplash.com/photo-1741515042603-70545daeb0c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWFmeSUyMGdyZWVucyUyMG9yZ2FuaWN8ZW58MXx8fHwxNzYyNjM5MzYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-emerald-900/20 to-green-900/20',
  },
  {
    id: 4,
    title: 'Bell Peppers',
    subtitle: 'Vibrant & Crisp',
    description: 'Colorful peppers packed with vitamins and garden-fresh flavor',
    image: 'https://images.unsplash.com/photo-1509377244-b9820f59c12f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHBlcHBlcnMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc2MjYzOTM2MXww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-yellow-900/20 to-red-900/20',
  },
  {
    id: 5,
    title: 'Fresh Herbs',
    subtitle: 'Aromatic Selection',
    description: 'Fragrant herbs grown with care to elevate your culinary creations',
    image: 'https://images.unsplash.com/photo-1625004675351-72f8e3b547a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGhlcmJzJTIwZ2FyZGVufGVufDF8fHx8MTc2MjU5NDY0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'from-green-900/20 to-teal-900/20',
  },
];

function ProductSection({ product, index }: { product: typeof products[0]; index: number }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, index % 2 === 0 ? 3 : -3, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.7, 1, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);

  return (
    <motion.div
      ref={sectionRef}
      style={{ opacity }}
      className="min-h-screen relative overflow-hidden"
    >
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${product.color}`} />
      
      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(134, 239, 172, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(134, 239, 172, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Column */}
            <div className="relative h-[600px] lg:h-[700px]">
              <motion.div
                style={{ y: imageY, rotate: imageRotate, scale: imageScale }}
                className="absolute inset-0 overflow-hidden rounded-3xl"
              >
                <ImageWithFallback
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </motion.div>
              
              {/* Floating Number */}
              <div className="absolute -top-8 -right-8 text-[200px] opacity-5 leading-none pointer-events-none">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>

            {/* Text Column */}
            <div className="relative z-10 lg:pl-12">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-4"
              >
                <span className="inline-block px-4 py-2 border border-green-300/20 rounded-full text-sm tracking-[0.2em] uppercase text-green-200">
                  {product.subtitle}
                </span>
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl mb-8 tracking-tight leading-tight"
              >
                {product.title}
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg md:text-xl text-green-100 mb-12 leading-relaxed max-w-lg"
              >
                {product.description}
              </motion.p>

              {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-10 py-5 overflow-hidden rounded-full border border-green-300/20 hover:border-green-300/40 transition-all duration-500"
              >
                <span className="relative z-10 tracking-wider uppercase text-sm text-green-100">
                  Shop This Product
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>

              {/* Product Number */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-16 flex items-center gap-6"
              >
                <div className="w-12 h-px bg-gradient-to-r from-green-500 to-transparent" />
                <span className="text-sm text-green-300/70 tracking-widest">
                  {String(index + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function PremiumCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative bg-black">
      {/* Intro Section */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/20 via-black to-black" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-2 border border-green-500/30 rounded-full">
            <span className="text-green-400 tracking-[0.3em] uppercase text-sm">
              Our Fresh Collection
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl mb-8 tracking-tight bg-gradient-to-r from-white via-green-200 to-white bg-clip-text text-transparent">
            Discover
            <br />
            Fresh Excellence
          </h2>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto mb-12 leading-relaxed">
            Scroll to explore our handpicked selection of fresh organic produce
          </p>
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-20 bg-gradient-to-b from-green-500 to-transparent"
            />
            <span className="text-sm text-green-400 tracking-widest uppercase">
              Scroll Down
            </span>
          </div>
        </div>
      </motion.div>

      {/* Progress Indicator */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="w-px h-64 bg-white/10 relative overflow-hidden">
          <motion.div
            style={{ scaleY: progressScale }}
            className="absolute inset-0 bg-gradient-to-b from-green-500 to-emerald-500 origin-top"
          />
        </div>
        <div className="mt-4 text-center">
          <span className="text-xs text-gray-500 tracking-wider">SCROLL</span>
        </div>
      </div>

      {/* Product Sections */}
      {products.map((product, index) => (
        <ProductSection key={product.id} product={product} index={index} />
      ))}

      {/* End Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-black to-green-950/20"
      >
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-5xl md:text-7xl mb-6 tracking-tight">
            Experience Nature's Bounty
          </h3>
          <p className="text-lg md:text-xl text-green-100 mb-12 leading-relaxed max-w-2xl mx-auto">
            Explore our complete range of fresh, organic farm products
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(134, 239, 172, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full transition-all duration-500"
          >
            <span className="tracking-wider uppercase">View All Products</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
