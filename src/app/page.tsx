
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Home as HomeIcon, Bone, MapPin, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DogCard } from "@/components/dog-card";
import { dogs } from "@/lib/dogs";
import { AnimatedPaw } from "@/components/animated-paw";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};


export default function Home() {
  const featuredDogs = dogs.slice(0, 3);

  return (
    <div className="flex flex-col min-h-dvh">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        <Image
          src="/home dog.jpg"
          alt="Happy dog running in a field"
          data-ai-hint="happy dog"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          className="relative z-10 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        >
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">
            Find Your Companion
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl font-body">
            Welcome to Raksana Anathashvan Foundation, where every wagging tail tells a story of hope and love.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="font-bold">
              <Link href="/dogs">Meet Our Dogs</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href="/donate">Donate Now</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      <section id="about" className="w-full py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <motion.div 
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              variants={fadeInLeft}
              viewport={{ once: true, amount: 0.5 }}
            >
              <h2 className="font-headline text-4xl font-bold tracking-tight">Our Mission: A Lifeline for Dogs in Need</h2>
              <p className="font-body text-lg text-muted-foreground">
                Raksana Anathashvan Foundation is built on a foundation of compassion. Our mission is to rescue, rehabilitate, and re-home dogs, providing them with a safe haven and a second chance at a happy life. We believe every dog deserves to be cherished.
              </p>
            </motion.div>
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              <motion.div className="flex flex-col items-center text-center p-4" variants={fadeInUp}>
                <Heart className="w-12 h-12 mb-4 text-primary" />
                <h3 className="font-headline text-xl font-bold">Rescue</h3>
                <p className="font-body text-muted-foreground">Saving lives from vulnerable situations.</p>
              </motion.div>
              <motion.div className="flex flex-col items-center text-center p-4" variants={fadeInUp}>
                <Bone className="w-12 h-12 mb-4 text-primary" />
                <h3 className="font-headline text-xl font-bold">Rehabilitate</h3>
                <p className="font-body text-muted-foreground">Providing care, a training, and love.</p>
              </motion.div>
              <motion.div className="flex flex-col items-center text-center p-4" variants={fadeInUp}>
                <HomeIcon className="w-12 h-12 mb-4 text-primary" />
                <h3 className="font-headline text-xl font-bold">Re-home</h3>
                <p className="font-body text-muted-foreground">Finding forever families.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="featured-dogs" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-headline text-4xl font-bold tracking-tight">Featured Pups</h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              These lovely souls are waiting for a family to call their own. Could it be you?
            </p>
          </div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {featuredDogs.map((dog) => (
              <motion.div key={dog.id} variants={fadeInUp}>
                <DogCard dog={dog} />
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline" className="font-bold">
              <Link href="/dogs">See All Our Dogs <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="how-to-help" className="w-full py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-headline text-4xl font-bold tracking-tight">How You Can Help</h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Your support makes our life-saving work possible. Join us in making a difference.
            </p>
          </div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={fadeInUp}>
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Adopt</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-muted-foreground mb-4">Give a dog a forever home. Change a life, and yours too.</p>
                  <Button asChild>
                    <Link href="/dogs">Find a Friend</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Donate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-muted-foreground mb-4">Every contribution helps us provide care and find homes.</p>
                  <Button asChild>
                    <Link href="/donate">Give Support</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Card className="hover:shadow-lg transition-shadow duration-300 h-full">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-body text-muted-foreground mb-4">Your feedback helps us grow and improve our sanctuary.</p>
                  <Button asChild>
                    <Link href="/feedback">Share Thoughts</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="location" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-headline text-4xl font-bold tracking-tight">Visit Our Sanctuary</h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              We welcome visitors who are interested in adopting, volunteering, or simply meeting our wonderful dogs. Find us at the location below.
            </p>
          </div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div 
              variants={fadeInLeft} 
              className="md:col-span-3 h-full min-h-[400px] rounded-lg overflow-hidden shadow-lg cursor-pointer"
              onClick={() => {
                window.open('https://www.google.com/maps/place/TEACHERS+COLONY+BAMNI,+BALLARPUR,+BEHIND+BALAJI+HIGH+SCHOOL+BAMNI+BALLARPU,+CHANDRAPUR,+442701,+MAHARASHTRA,+INDIA', '_blank');
              }}
              role="button"
              tabIndex={0}
              onKeyPress={e => { if (e.key === 'Enter' || e.key === ' ') {
                window.open('https://www.google.com/maps/place/TEACHERS+COLONY+BAMNI,+BALLARPUR,+BEHIND+BALAJI+HIGH+SCHOOL+BAMNI+BALLARPU,+CHANDRAPUR,+442701,+MAHARASHTRA,+INDIA', '_blank');
              }}}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.996191310185!2d77.21773951508249!3d28.63000788241858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd3f0d5a0c3b%3A0x8d7d9d7c3d2e0f!2sConnaught%20Place!5e0!3m2!1sen!2sin!4v1678886 Connaught%20Place"
                width="100%"
                height="100%"
                style={{ border: 0, pointerEvents: 'none' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sanctuary Location Map"
              ></iframe>
            </motion.div>
            <motion.div variants={fadeInRight} className="md:col-span-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Contact & Visit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 font-body">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <h4 className="font-bold">Address</h4>
                      <p className="text-muted-foreground">TEACHERS COLONY BAMNI, BALLARPUR, BEHIND BALAJI HIGH SCHOOL BAMNI BALLARPU, CHANDRAPUR, 442701, MAHARASHTRA, INDIA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <h4 className="font-bold">Phone</h4>
                      <p className="text-muted-foreground">+91 9022317695</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <h4 className="font-bold">Email</h4>
                      <p className="text-muted-foreground">raksanaanathashvanfoundation@gmail.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AnimatedPaw />
    </div>
  );
}
