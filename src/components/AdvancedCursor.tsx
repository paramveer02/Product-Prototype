import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, AnimatePresence } from 'framer-motion';

// Leaf and dust particle types
interface Particle {
  id: number;
  x: number;
  y: number;
  type: 'leaf' | 'dust';
  rotation: number;
  size: number;
}

export function AdvancedCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdRef = useRef(0);
  const lastSpawnTime = useRef(0);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spawn particles as cursor moves
  useEffect(() => {
    const spawnParticles = (x: number, y: number) => {
      const now = Date.now();
      // Spawn particles every 50ms for smooth trail
      if (now - lastSpawnTime.current < 50) return;
      lastSpawnTime.current = now;

      const newParticles: Particle[] = [];
      
      // Spawn 2-3 particles per frame
      const count = Math.floor(Math.random() * 2) + 2;
      
      for (let i = 0; i < count; i++) {
        const type = Math.random() > 0.6 ? 'leaf' : 'dust';
        newParticles.push({
          id: particleIdRef.current++,
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          type,
          rotation: Math.random() * 360,
          size: type === 'leaf' ? Math.random() * 15 + 10 : Math.random() * 8 + 4,
        });
      }

      setParticles(prev => {
        // Keep only last 30 particles for performance
        const combined = [...prev, ...newParticles];
        return combined.slice(-30);
      });

      // Remove particles after animation completes
      setTimeout(() => {
        setParticles(prev => 
          prev.filter(p => !newParticles.find(np => np.id === p.id))
        );
      }, 2000);
    };

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      spawnParticles(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
        const text = target.getAttribute('data-cursor-text');
        if (text) setCursorText(text);
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorText('');
    };

    // Add event listeners to interactive elements
    document.querySelectorAll('button, a, [data-cursor-text]').forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter as any);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.querySelectorAll('button, a, [data-cursor-text]').forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter as any);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Particle Trail System */}
      <div className="fixed inset-0 pointer-events-none z-[9995] hidden lg:block">
        <AnimatePresence>
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{ 
                opacity: 0.8,
                scale: 1,
                x: particle.x,
                y: particle.y,
              }}
              animate={{ 
                opacity: 0,
                scale: particle.type === 'leaf' ? [1, 1.2, 0.8, 0] : [1, 0.5, 0],
                x: particle.x + (Math.random() - 0.5) * 40,
                y: particle.y + Math.random() * 60 + 20,
                rotate: particle.type === 'leaf' 
                  ? [particle.rotation, particle.rotation + 180, particle.rotation + 360]
                  : particle.rotation,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: particle.type === 'leaf' ? 2 : 1.5,
                ease: [0.43, 0.13, 0.23, 0.96],
              }}
              className="absolute"
              style={{
                width: particle.size,
                height: particle.size,
              }}
            >
              {particle.type === 'leaf' ? (
                // Leaf SVG
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                  <path
                    d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.5 0 2.5-1 2.5-2.5V17c0-1.1.9-2 2-2h2.5c1.5 0 2.5-1 2.5-2.5C22 6.5 17.5 2 12 2z"
                    fill="rgba(134, 239, 172, 0.6)"
                    className="drop-shadow-lg"
                  />
                  <path
                    d="M12 2c-1 1-2 3-2 5s1 4 2 5c1-1 2-3 2-5s-1-4-2-5z"
                    fill="rgba(110, 231, 183, 0.4)"
                  />
                </svg>
              ) : (
                // Dust particle
                <div 
                  className="w-full h-full rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(209, 250, 229, 0.8) 0%, rgba(134, 239, 172, 0.4) 50%, transparent 100%)',
                    filter: 'blur(2px)',
                  }}
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main cursor dot */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-3 h-3 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
      >
        <div className="w-full h-full bg-white rounded-full" />
      </motion.div>

      {/* Cursor ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 80 : 40,
          height: isHovering ? 80 : 40,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        <div className="w-full h-full border-2 border-white/30 rounded-full relative">
          {cursorText && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 flex items-center justify-center text-white text-xs uppercase tracking-wider"
            >
              {cursorText}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Trailing glow effect */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9997] hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ type: 'spring', damping: 15, stiffness: 150 }}
      >
        <motion.div
          className="w-full h-full rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(134, 239, 172, 0.3) 0%, rgba(110, 231, 183, 0.15) 40%, transparent 70%)',
            filter: 'blur(8px)',
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>
    </>
  );
}
