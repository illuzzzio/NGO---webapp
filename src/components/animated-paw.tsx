
"use client";

import { useEffect, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { PawPrint } from 'lucide-react';

export function AnimatedPaw() {
  const controls = useAnimationControls();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const sequence = async () => {
      // Wait a short moment before starting
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Animate across the screen quickly
      await controls.start({
          x: '100vw', 
          opacity: [0, 1, 1, 0],
          transition: { 
              x: { duration: 3, ease: 'linear' },
              opacity: { duration: 3, times: [0, 0.1, 0.9, 1] },
          }
      });

      setIsVisible(false);
    };

    sequence();
  }, [controls]);

  if (!isVisible) {
    return null;
  }
  
  return (
    <motion.div
      className="fixed top-5 left-0 z-50"
      style={{ x: '-150px' }} // Start off-screen
      animate={controls}
    >
      <PawPrint className="w-16 h-16 text-primary drop-shadow-lg" />
    </motion.div>
  );
}
