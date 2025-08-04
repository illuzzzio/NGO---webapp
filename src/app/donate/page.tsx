
"use client";

import { useState } from "react";
import { HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const presetAmounts = [500, 1000, 2500, 5000];

export default function DonatePage() {
  const [amount, setAmount] = useState<number | string>(1000);
  const { toast } = useToast();

  const handleDonate = () => {
    if (Number(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a positive donation amount.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Thank You!",
      description: `Your donation of ₹${amount} is greatly appreciated. We are redirecting you to our secure payment partner.`,
    });
  };

  return (
    <div className="container mx-auto max-w-2xl py-16 px-4 md:px-6">
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, ease: "easeInOut" }}
       >
        <Card className="shadow-lg">
            <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                <HeartHandshake className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="font-headline text-4xl">Make a Difference</CardTitle>
            <CardDescription className="font-body text-lg">
                Your generosity helps us provide food, shelter, and medical care to dogs in need.
                Every rupee counts!
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {presetAmounts.map((preset) => (
                <Button
                    key={preset}
                    variant={amount === preset ? "default" : "outline"}
                    className="py-6 text-lg font-bold"
                    onClick={() => setAmount(preset)}
                >
                    ₹{preset}
                </Button>
                ))}
            </div>
            <div className="flex items-center gap-4">
                <span className="text-2xl font-bold">₹</span>
                <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Custom Amount"
                className="py-6 text-lg font-bold"
                />
            </div>
            <Button size="lg" className="w-full text-lg font-bold" onClick={handleDonate}>
                Donate with Razorpay
            </Button>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
