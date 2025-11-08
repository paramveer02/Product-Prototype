import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show MonPro-AI intro for 4 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-green-950 via-emerald-950 to-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-green-400/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.6, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Radial glow effects */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 50% 50%, rgba(134, 239, 172, 0.15) 0%, transparent 50%)',
                'radial-gradient(circle at 50% 50%, rgba(134, 239, 172, 0.25) 0%, transparent 60%)',
                'radial-gradient(circle at 50% 50%, rgba(134, 239, 172, 0.15) 0%, transparent 50%)',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />

          <div className="text-center relative z-10">
            {/* 3D Avatar with Hindu-inspired Ganesh */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 relative"
            >
              <motion.div
                className="relative w-40 h-40 mx-auto"
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Multiple glowing rings behind for depth */}
                <motion.div
                  className="absolute inset-0 rounded-full blur-xl"
                  animate={{
                    boxShadow: [
                      '0 0 30px rgba(134, 239, 172, 0.4), 0 0 60px rgba(134, 239, 172, 0.2)',
                      '0 0 50px rgba(134, 239, 172, 0.6), 0 0 100px rgba(134, 239, 172, 0.3)',
                      '0 0 30px rgba(134, 239, 172, 0.4), 0 0 60px rgba(134, 239, 172, 0.2)',
                    ],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* Avatar image with sophisticated border */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-green-400/60 shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758210125269-a66cb14ca6b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW5lc2glMjBzdGF0dWUlMjBnb2xkfGVufDF8fHx8MTc2MjY0MDIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="MonPro-AI Avatar"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent" />
                </div>

                {/* Orbiting particles */}
                {[0, 120, 240].map((angle, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-green-300 rounded-full"
                    style={{
                      top: '50%',
                      left: '50%',
                    }}
                    animate={{
                      x: [
                        Math.cos((angle * Math.PI) / 180) * 90,
                        Math.cos(((angle + 360) * Math.PI) / 180) * 90,
                      ],
                      y: [
                        Math.sin((angle * Math.PI) / 180) * 90,
                        Math.sin(((angle + 360) * Math.PI) / 180) * 90,
                      ],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* MonPro-AI Branding */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-6"
            >
              <motion.div
                className="text-6xl md:text-7xl tracking-tight mb-3 bg-gradient-to-r from-green-300 via-emerald-200 to-green-300 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                style={{
                  backgroundSize: '200% 100%',
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                MonPro-AI
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.7 }}
                className="text-sm md:text-base text-green-300/80 tracking-[0.3em] uppercase mb-4"
              >
                Intelligent Automation Solutions
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 1 }}
                className="text-xs text-green-400/60 tracking-wider max-w-md mx-auto leading-relaxed"
              >
                Transforming businesses through intelligent automation
                <br />
                Streamlining operations · Optimizing resources · Maximizing productivity
              </motion.div>
            </motion.div>

            {/* Elegant progress indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.2 }}
              className="flex gap-2 justify-center"
            >
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 bg-green-400 rounded-full"
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </motion.div>

            {/* Developer info - subtle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-12 text-xs text-green-500/40 tracking-wider"
            >
              Developed by Paramvir Marwah · Germany/France
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
