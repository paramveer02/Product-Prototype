import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function PageTransition() {
  // Disabled - Using LoadingAnimation only
  const [isTransitioning] = useState(false);

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 bg-black z-[9999]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </AnimatePresence>
  );
}
