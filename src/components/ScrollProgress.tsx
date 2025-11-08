import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'carousel', label: 'Collection' },
  { id: 'about', label: 'About' },
  { id: 'showcase', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export function ScrollProgress() {
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      
      const progress = scrollPosition / (documentHeight - windowHeight);
      const sectionIndex = Math.floor(progress * sections.length);
      setActiveSection(Math.min(sectionIndex, sections.length - 1));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-6">
      {/* Progress bar */}
      <div className="relative w-px h-[400px]">
        {/* Background line */}
        <div className="absolute inset-0 bg-white/10" />
        
        {/* Progress fill */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500 origin-top"
          style={{ scaleY: scrollYProgress }}
        />

        {/* Section dots */}
        {sections.map((section, index) => (
          <motion.div
            key={section.id}
            className="absolute left-1/2 -translate-x-1/2 cursor-pointer group"
            style={{ top: `${(index / (sections.length - 1)) * 100}%` }}
            onClick={() => {
              const element = document.getElementById(section.id);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {/* Dot */}
            <motion.div
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSection === index
                  ? 'bg-white scale-125'
                  : 'bg-white/30 hover:bg-white/60'
              }`}
              whileHover={{ scale: 1.5 }}
            />

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap"
            >
              <span className="text-xs tracking-widest uppercase text-white bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                {section.label}
              </span>
            </motion.div>

            {/* Active indicator */}
            {activeSection === index && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 border-purple-500"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Scroll percentage */}
      <motion.div
        className="text-xs text-white/50 tracking-widest"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <motion.span className="text-white">
          {Math.round(scrollYProgress.get() * 100)}%
        </motion.span>
      </motion.div>
    </div>
  );
}
