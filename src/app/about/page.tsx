
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { teamMembers } from "@/lib/team";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bone,
  Syringe,
  Stethoscope,
  HeartHandshake,
  BrainCircuit,
  Users,
  Home,
  Sparkles,
  HeartPulse,
} from "lucide-react";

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

const careServices = [
  {
    icon: Bone,
    title: "Nutritious Meals",
    description: "High-quality food tailored to each dog's dietary needs.",
  },
  {
    icon: Syringe,
    title: "Vaccinations",
    description: "Complete vaccination schedules to protect against diseases.",
  },
  {
    icon: Stethoscope,
    title: "Health Checks",
    description: "Regular vet check-ups and preventative medical care.",
  },
  {
    icon: HeartHandshake,
    title: "Spay/Neuter",
    description: "Promoting responsible pet ownership through spay/neuter services.",
  },
  {
    icon: BrainCircuit,
    title: "Behavioral Training",
    description: "Positive reinforcement training to help dogs become great companions.",
  },
  {
    icon: Users,
    title: "Socialization",
    description: "Safe and supervised play to build social skills with people and dogs.",
  },
  {
    icon: Home,
    title: "Safe Shelter",
    description: "A clean, comfortable, and loving environment for every animal.",
  },
  {
    icon: Sparkles,
    title: "Grooming",
    description: "Keeping our dogs healthy and happy with regular grooming.",
  },
  {
    icon: HeartPulse,
    title: "Emergency Care",
    description: "24/7 access to veterinary care for any urgent medical needs.",
  },
];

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
          effort is the heartbeat of Raksana Anathashvan Foundation, driving our mission to rescue and re-home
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

      <motion.div
        className="mt-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="text-center space-y-4 mb-12">
            <h2 className="font-headline text-4xl font-bold tracking-tight">Our Commitment to Care</h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
                We provide a comprehensive range of services to ensure every animal is healthy, happy, and ready for a new home.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {careServices.map((service) => (
                <Card key={service.title} className="text-center p-6 flex flex-col items-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-4">
                        <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl mb-2">{service.title}</CardTitle>
                    <p className="font-body text-muted-foreground">{service.description}</p>
                </Card>
            ))}
        </div>
      </motion.div>
    </div>
  );
}
