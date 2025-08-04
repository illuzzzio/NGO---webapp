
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
    
    // Slide in
    await controls.start({ x: 0, y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } });

    // "Bark" animation - quick scale up and down, repeated 3 times
    for (let i = 0; i < 3; i++) {
        await controls.start({ scale: 1.1, transition: { duration: 0.1 } });
        await controls.start({ scale: 1, transition: { duration: 0.1 } });
        await new Promise(resolve => setTimeout(resolve, 150)); // pause between barks
    }
    
    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Slide out
    await controls.start({ y: 200, opacity: 0, transition: { duration: 0.7, ease: "easeIn" } });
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
      className="fixed bottom-0 right-5 z-50"
      initial={{ x: 200, y: 200, opacity: 0 }}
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
