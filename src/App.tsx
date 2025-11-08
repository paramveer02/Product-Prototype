import { useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { PremiumNavigation } from "./components/PremiumNavigation";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { PremiumCarousel } from "./components/PremiumCarousel";
import { LoadingAnimation } from "./components/LoadingAnimation";
import { SEOHead } from "./components/SEOHead";
import { PageTransition } from "./components/PageTransition";
import { AdvancedCursor } from "./components/AdvancedCursor";
import { TextRevealScroll } from "./components/TextRevealScroll";
import { MagneticGrid } from "./components/MagneticGrid";
import { ScrollProgress } from "./components/ScrollProgress";
import { EnhancedScrollContainer } from "./components/EnhancedScrollContainer";
import { InteractiveTreeSection } from "./components/InteractiveTreeSection";
import { ShoppingCart } from "./components/ShoppingCart";

export default function App() {
  const { scrollYProgress } = useScroll();

  // Smooth scroll behavior and retina optimization
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    const dpr = window.devicePixelRatio || 1;
    if (dpr > 1) {
      document.documentElement.classList.add("retina");
    }

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <>
      {/* SEO Optimization */}
      <SEOHead />

      {/* Premium Page Transition */}
      <PageTransition />

      {/* Loading Animation */}
      <LoadingAnimation />

      <EnhancedScrollContainer>
        <div className="bg-black text-white overflow-x-hidden antialiased">
          {/* Advanced Custom Cursor - €5000 Level */}
          <AdvancedCursor />

          {/* Shopping Cart */}
          <ShoppingCart />

          {/* Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 origin-left z-50"
            style={{
              scaleX: scrollYProgress,
              boxShadow: "0 0 10px rgba(168, 85, 247, 0.8)",
            }}
          />

          {/* Advanced Scroll Progress with Section Navigation */}
          <ScrollProgress />

          {/* Navigation */}
          <PremiumNavigation />

          {/* Hero Section */}
          <div id="hero">
            <HeroSection />
          </div>

          {/* Interactive Tree Section - Miti sé */}
          <InteractiveTreeSection />

          {/* Premium Carousel - Scroll-based */}
          <div id="carousel">
            <PremiumCarousel />
          </div>

          {/* Text Reveal Scroll */}
          <TextRevealScroll />

          {/* About Section */}
          {/* <div id="about">
            <AboutSection />
          </div> */}

          {/* Magnetic Grid Showcase */}
          <div id="showcase">
            <MagneticGrid />
          </div>

          {/* Contact Section */}
          <div id="contact">
            <ContactSection />
          </div>

          {/* Footer */}
          <Footer />

          {/* Back to Top Button */}
          <div className="fixed bottom-8 right-8 z-40 hidden lg:block">
            <motion.button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="p-4 bg-purple-500/20 backdrop-blur-sm rounded-full border border-white/10 hover:bg-purple-500/30 transition-colors"
              whileHover={{
                scale: 1.1,
                y: -5,
                boxShadow:
                  "0 10px 30px rgba(168, 85, 247, 0.4)",
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              data-cursor-text="Top"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </motion.button>
          </div>

          {/* Ambient Background Effects */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>
        </div>
      </EnhancedScrollContainer>
    </>
  );
}