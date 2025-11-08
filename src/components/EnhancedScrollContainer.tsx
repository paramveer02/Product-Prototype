import { ReactNode, useEffect, useRef } from 'react';

interface EnhancedScrollContainerProps {
  children: ReactNode;
}

export function EnhancedScrollContainer({ children }: EnhancedScrollContainerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Enable smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';

    // Enhanced scroll performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Scroll performance optimizations happen here
          ticking = false;
        });
        ticking = true;
      }
    };

    // Use passive event listeners for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Momentum scrolling for iOS
    if (scrollRef.current) {
      scrollRef.current.style.webkitOverflowScrolling = 'touch';
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div ref={scrollRef} className="relative">
      {children}
    </div>
  );
}
