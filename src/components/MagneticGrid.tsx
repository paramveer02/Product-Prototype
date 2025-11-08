import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

const gridItems = [
  {
    id: 1,
    title: 'Organic Vegetables',
    category: 'Farm Fresh',
    image: 'https://images.unsplash.com/photo-1631403633660-0b756efc3851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0JTIwcHJvZHVjZXxlbnwxfHx8fDE3NjI2MDYwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    title: 'Fresh Produce',
    category: 'Daily Harvest',
    image: 'https://images.unsplash.com/photo-1603403887668-a23fbcd4d8be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZydWl0cyUyMGJhc2tldHxlbnwxfHx8fDE3NjI2MzkzNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    title: 'Garden Cucumbers',
    category: 'Fresh Selection',
    image: 'https://images.unsplash.com/photo-1758641627084-4b16603772f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY3VjdW1iZXIlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc2MjYzOTM2Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 4,
    title: 'Colorful Peppers',
    category: 'Vibrant & Fresh',
    image: 'https://images.unsplash.com/photo-1509377244-b9820f59c12f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHBlcHBlcnMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc2MjYzOTM2MXww&ixlib=rb-4.1.0&q=80&w=1080',
    span: 'col-span-1 row-span-1',
  },
];

export function MagneticGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 border border-green-500/30 rounded-full mb-8"
          >
            <span className="text-green-400 tracking-[0.3em] uppercase text-sm">
              Our Collection
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl mb-6 tracking-tight"
          >
            Farm Fresh Showcase
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto leading-relaxed"
          >
            Hover to explore our fresh selection of organic produce
          </motion.p>
        </div>

        {/* Magnetic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[300px] max-w-7xl mx-auto">
          {gridItems.map((item, index) => (
            <MagneticGridItem
              key={item.id}
              item={item}
              index={index}
              isHovered={hoveredId === item.id}
              onHover={() => setHoveredId(item.id)}
              onLeave={() => setHoveredId(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface MagneticGridItemProps {
  item: typeof gridItems[0];
  index: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function MagneticGridItem({ item, index, isHovered, onHover, onLeave }: MagneticGridItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    onLeave();
  };

  return (
    <motion.div
      ref={itemRef}
      className={`${item.span} group relative overflow-hidden rounded-2xl cursor-pointer`}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={handleMouseLeave}
      data-cursor-text="View"
    >
      {/* Image with magnetic effect */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      >
        <ImageWithFallback
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{
            y: isHovered ? 0 : 20,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="mb-3"
        >
          <span className="text-sm tracking-widest uppercase text-green-400">
            {item.category}
          </span>
        </motion.div>

        <h3 className="text-2xl md:text-3xl mb-2 tracking-tight transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-500">
          {item.title}
        </h3>

        {/* Animated underline */}
        <motion.div
          className="h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '100%' : 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/0 group-hover:border-green-300/30 transition-colors duration-500" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/0 group-hover:border-green-300/30 transition-colors duration-500" />

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at center, rgba(134, 239, 172, 0.2) 0%, transparent 70%)',
        }}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
      />
    </motion.div>
  );
}
