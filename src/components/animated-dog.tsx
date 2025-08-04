
"use client";

import { useEffect, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';

export function AnimatedDog() {
  const controls = useAnimationControls();
  const [isVisible, setIsVisible] = useState(true);

  const sequence = async () => {
    // Wait 3 seconds before starting
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Animate across the screen
    await controls.start({
        x: '100vw', 
        opacity: [0, 1, 1, 0],
        y: [20, 0, 20],
        transition: { 
            x: { duration: 10, ease: 'linear' },
            opacity: { duration: 10, times: [0, 0.1, 0.9, 1] },
            y: { duration: 1.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
        }
    });

    setIsVisible(false);
  };

  useEffect(() => {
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
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="150" 
        height="150" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="drop-shadow-lg"
      >
        <path d="M12.48 5.45a.5.5 0 0 0-.48-.55c-.22.02-.43.12-.59.28L8.66 8H6a2 2 0 0 0-2 2v3.31A7.12 7.12 0 0 0 4.16 19c.4.63 1.22 1 2.34 1h.32a.5.5 0 0 0 .5-.5V13a1 1 0 0 1 1-1h1.52a2 2 0 0 1 1.83 1.15l.59 1.18a1 1 0 0 0 1.73.04L16 12h3a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2.34" fill="hsl(var(--primary))" />
        <path d="M12.48 5.45a.5.5 0 0 0-.48-.55c-.22.02-.43.12-.59.28L8.66 8H6a2 2 0 0 0-2 2v3.31A7.12 7.12 0 0 0 4.16 19c.4.63 1.22 1 2.34 1h.32a.5.5 0 0 0 .5-.5V13a1 1 0 0 1 1-1h1.52a2 2 0 0 1 1.83 1.15l.59 1.18a1 1 0 0 0 1.73.04L16 12h3a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2.34" stroke="hsl(var(--foreground))" />
        <path d="M9 13v7" stroke="hsl(var(--foreground))" />
        <path d="M14 13v7" stroke="hsl(var(--foreground))" />
      </svg>
    </motion.div>
  );
}
