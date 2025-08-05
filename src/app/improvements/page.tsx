
"use client";

import { improvements } from "@/lib/improvements";
import { ImprovementCard } from "@/components/improvement-card";
import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function ImprovementsPage() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
      <motion.div
        className="text-center space-y-4 mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-headline text-5xl font-bold tracking-tight">Our Success Stories</h1>
        <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
          Witness the incredible transformations of the dogs we've rescued. Each story is a testament to the power of care, love, and a second chance.
        </p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative"
      >
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {improvements.map((story) => (
              <CarouselItem key={story.id}>
                <div className="p-1">
                  <ImprovementCard story={story} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8" />
          <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8" />
        </Carousel>
      </motion.div>
    </div>
  );
}
