import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function TextRevealScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  const backgroundPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ['0% 50%', '100% 50%']
  );

  const words = 'From our organic farms to your table celebrating nature\'s finest harvest with sustainable farming practices'.split(' ');

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center py-32 overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'linear-gradient(45deg, #000 0%, #064e3b 25%, #065f46 50%, #064e3b 75%, #000 100%)',
          backgroundSize: '400% 400%',
          backgroundPosition,
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(134, 239, 172, 0.3) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          style={{ opacity, scale }}
          className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-center leading-tight tracking-tight"
        >
          {words.map((word, wordIndex) => (
            <motion.span
              key={wordIndex}
              className="inline-block mr-3 md:mr-5"
              initial={{ opacity: 0.3, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{
                duration: 0.5,
                delay: wordIndex * 0.1,
                ease: 'easeOut',
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>
      </div>

      {/* Decorative corner elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-green-500/30"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-emerald-500/30"
      />
    </section>
  );
}
