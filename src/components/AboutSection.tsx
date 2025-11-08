import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="relative py-32 bg-black overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute top-1/4 left-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
        className="absolute bottom-1/4 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 border border-green-500/30 rounded-full backdrop-blur-sm mb-6"
          >
            <span className="text-sm tracking-widest uppercase text-green-300">About Miti sé</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl mb-8 tracking-tight"
          >
            Cultivating Nature's
            <br />
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">
              Finest Harvest
            </span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            { number: '50+', label: 'Organic Products' },
            { number: '100%', label: 'Natural & Fresh' },
            { number: '20+', label: 'Years Experience' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8 border border-green-500/20 rounded-2xl backdrop-blur-sm"
              whileHover={{ scale: 1.05, borderColor: 'rgba(134, 239, 172, 0.4)' }}
            >
              <motion.div
                className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-green-200/70 tracking-wide uppercase text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl text-green-100 leading-relaxed text-center mb-8"
          >
            At Miti sé, we're passionate about bringing you the finest organic produce straight from our sustainable farms. 
            Every fruit and vegetable is carefully nurtured using traditional farming methods combined with modern organic practices.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-green-100/80 leading-relaxed text-center"
          >
            Our commitment to quality, sustainability, and the environment ensures that every product you receive is not just 
            fresh and delicious, but also contributes to a healthier planet for future generations.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
