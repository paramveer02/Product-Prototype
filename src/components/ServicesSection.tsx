import { motion } from 'framer-motion';
import { useRef } from 'react';

const LeafIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const TruckIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const RecycleIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const HeartIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const services = [
  {
    icon: LeafIcon,
    title: 'Organic Farming',
    description: 'Sustainably grown produce using 100% organic methods, free from harmful pesticides and chemicals.',
  },
  {
    icon: TruckIcon,
    title: 'Farm Fresh Delivery',
    description: 'Direct from our farms to your doorstep, ensuring maximum freshness and quality in every delivery.',
  },
  {
    icon: RecycleIcon,
    title: 'Sustainable Practices',
    description: 'Committed to eco-friendly farming methods that nurture the soil and protect our environment.',
  },
  {
    icon: HeartIcon,
    title: 'Quality Guarantee',
    description: 'Every product hand-selected and quality-checked to meet our highest standards of excellence.',
  },
];

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="services" ref={containerRef} className="relative py-32 bg-gradient-to-b from-black to-green-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 border border-green-500/30 rounded-full backdrop-blur-sm mb-6"
          >
            <span className="text-sm tracking-widest uppercase text-green-300">What We Offer</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl mb-6 tracking-tight"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-green-100/80 max-w-2xl mx-auto leading-relaxed"
          >
            Bringing nature's finest to your table with care, quality, and sustainability
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative p-8 border border-green-500/20 rounded-2xl backdrop-blur-sm hover:border-green-500/40 transition-all duration-500"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                
                <div className="relative z-10">
                  <div className="mb-6 inline-flex p-4 bg-green-500/10 rounded-xl group-hover:bg-green-500/20 transition-colors text-green-400">
                    <Icon />
                  </div>
                  
                  <h3 className="text-2xl mb-4 tracking-tight">{service.title}</h3>
                  <p className="text-green-100/70 leading-relaxed">{service.description}</p>
                  
                  <motion.div
                    className="mt-6 flex items-center gap-2 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-sm tracking-wider uppercase">Learn More</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
