import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";

const ArrowDownIcon = () => (
  <svg
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 14l-7 7m0 0l-7-7m7 7V3"
    />
  </svg>
);

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  // Smooth spring animation for cursor position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, {
    damping: 30,
    stiffness: 200,
  });
  const smoothMouseY = useSpring(mouseY, {
    damping: 30,
    stiffness: 200,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "50%"],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 0.5, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // Track mouse position for cursor reveal effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect =
          containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePosition({ x, y });
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener(
          "mousemove",
          handleMouseMove,
        );
      }
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="relative h-screen overflow-hidden"
    >
      {/* Background with Parallax */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 bg-gradient-to-br from-green-950 via-emerald-900 to-teal-950"
      >
        {/* Interactive particle background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(134, 239, 172, 0.4) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Floating dust particles */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 left-1/6 w-2 h-2 bg-green-300/40 rounded-full blur-sm"
          />
          <motion.div
            animate={{
              y: [0, -30, 0],
              x: [0, -15, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-1/3 right-1/4 w-3 h-3 bg-emerald-300/30 rounded-full blur-sm"
          />
          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 12, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-teal-300/35 rounded-full blur-sm"
          />
          <motion.div
            animate={{
              y: [0, -18, 0],
              x: [0, -8, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute top-2/3 right-1/3 w-2 h-2 bg-green-400/40 rounded-full blur-sm"
          />
        </div>
      </motion.div>

      {/* Hidden Background - Revealed by Cursor Movement */}
      <motion.div
        className="absolute inset-0 z-[1]"
        style={{
          maskImage: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, transparent 100%)`,
        }}
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1657288089316-c0350003ca49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGZhcm18ZW58MXx8fHwxNzYyNjE0ODUyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Organic Farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
          {/* Premium grid overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
      </motion.div>

      {/* Cursor Spotlight Indicator */}
      <motion.div
        className="absolute pointer-events-none z-[2] hidden lg:block"
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="w-[600px] h-[600px] rounded-full border border-green-300/20"
          style={{
            background:
              "radial-gradient(circle, rgba(134, 239, 172, 0.1) 0%, transparent 50%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <div className="inline-block px-6 py-2 border border-green-300/20 rounded-full backdrop-blur-sm bg-black/20">
            <span className="text-sm tracking-widest uppercase text-green-200">
              🌱 Nature's Finest Selection
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mb-6"
        >
          <div className="text-6xl md:text-8xl lg:text-9xl tracking-tight mb-4">
            Miti sé
          </div>
          <div className="text-4xl md:text-5xl lg:text-6xl tracking-tight">
            <span className="bg-gradient-to-r from-green-300 via-emerald-200 to-teal-300 bg-clip-text text-transparent">
              Farm to Table Excellence
            </span>
          </div>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-lg md:text-xl text-green-100 max-w-3xl mb-8 leading-relaxed"
        >
          Experience the authentic taste of nature's finest
          organic produce,
          <br className="hidden md:block" />
          cultivated with passion and delivered with care from
          our farms to your home
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 text-green-200/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm tracking-wide">
                100% Organic
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm tracking-wide">
                Farm Fresh Daily
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="text-sm tracking-wide">
                Sustainable Farming
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            onClick={() =>
              document
                .getElementById("tree")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative px-8 py-4 bg-green-500/20 border border-green-300/30 rounded-full backdrop-blur-sm hover:bg-green-500/30 transition-all duration-300"
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(134, 239, 172, 0.6)",
              boxShadow: "0 0 30px rgba(134, 239, 172, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            data-cursor-text="Explore"
          >
            <span className="text-sm tracking-widest uppercase text-green-100">
              Explore Our Collection
            </span>
          </motion.button>

          <motion.button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative px-8 py-4 border border-green-300/20 rounded-full backdrop-blur-sm hover:bg-green-500/10 transition-all duration-300"
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(134, 239, 172, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            data-cursor-text="Contact"
          >
            <span className="text-sm tracking-widest uppercase text-green-200">
              Get in Touch
            </span>
          </motion.button>
        </motion.div>

        {/* 3D Floating Elements */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 left-1/4 w-20 h-20 bg-green-500/10 rounded-full blur-xl"
            style={{ transform: "translateZ(100px)" }}
          />
          <motion.div
            animate={{
              y: [0, -25, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute top-1/3 right-1/4 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl"
            style={{ transform: "translateZ(150px)" }}
          />
          <motion.div
            animate={{
              y: [0, 15, 0],
              rotate: [0, 3, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-1/3 left-1/3 w-24 h-24 bg-teal-500/10 rounded-full blur-xl"
            style={{ transform: "translateZ(80px)" }}
          />
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: 1.5,
            repeat: Infinity,
          }}
          className="absolute bottom-12 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-green-300/70 tracking-widest uppercase">
            Move cursor to explore
          </span>
          <div className="text-green-300/50">
            <ArrowDownIcon />
          </div>
        </motion.div>
      </motion.div>

      {/* Premium vignette effect */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)",
          }}
        />
      </div>
    </div>
  );
}