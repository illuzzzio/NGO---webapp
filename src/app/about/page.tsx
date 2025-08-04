
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { teamMembers } from "@/lib/team";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function AboutPage() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
      <motion.div
        className="text-center space-y-4 mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-headline text-5xl font-bold tracking-tight">Our Dedicated Team</h1>
        <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
          We are a group of passionate individuals committed to animal welfare. Our team's collective
          effort is the heartbeat of Pawsitive Sanctuary, driving our mission to rescue and re-home
          dogs in need.
        </p>
      </motion.div>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {teamMembers.map((member) => (
          <motion.div key={member.id} variants={fadeInUp}>
            <Card className="text-center overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
              <CardHeader className="p-0">
                <div className="relative w-full h-72">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    data-ai-hint={member.dataAiHint}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="font-headline text-2xl font-bold">{member.name}</h3>
                <p className="text-primary font-body font-semibold">{member.role}</p>
                <p className="text-muted-foreground mt-2 font-body">{member.bio}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
