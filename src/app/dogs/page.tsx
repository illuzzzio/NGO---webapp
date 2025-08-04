"use client";

import { dogs } from "@/lib/dogs";
import { DogCard } from "@/components/dog-card";
import { motion } from "framer-motion";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function DogsPage() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
      <motion.div
        className="text-center space-y-4 mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-headline text-5xl font-bold tracking-tight">Meet Our Dogs</h1>
        <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
          Each one of our dogs has a unique story and is ready to start a new chapter with a loving family.
          Take a look and see who captures your heart.
        </p>
      </motion.div>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {dogs.map((dog) => (
           <motion.div key={dog.id} variants={fadeInUp}>
             <DogCard dog={dog} />
           </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
