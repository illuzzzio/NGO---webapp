
"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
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
            x: { duration: 8, ease: 'linear' },
            opacity: { duration: 8, times: [0, 0.1, 0.9, 1] },
            y: { duration: 1.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
        }
    });

    setIsVisible(false);
  };

  useEffect(() => {
    sequence();
  }, []);

  if (!isVisible) {
    return null;
  }
  
  return (
    <motion.div
      className="fixed top-5 left-0 z-50"
      style={{ x: '-150px' }} // Start off-screen
      animate={controls}
    >
        <Image
          src="https://placehold.co/150x150.png"
          alt="Animated happy dog"
          data-ai-hint="happy dog"
          width={150}
          height={150}
        />
    </motion.div>
  );
}
