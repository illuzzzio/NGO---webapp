"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const feedbackFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;

async function submitFeedback(data: FeedbackFormValues) {
  "use server";
  // Here you would typically send the data to your backend, an email service, or a database.
  // For this demo, we'll just log it to the console.
  console.log("Feedback received:", data);
  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: "Thank you for your feedback!" };
}

export default function FeedbackPage() {
  const { toast } = useToast();
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(data: FeedbackFormValues) {
    const result = await submitFeedback(data);
    if (result.success) {
      toast({
        title: "Feedback Sent!",
        description: result.message,
      });
      form.reset();
    } else {
        toast({
            title: "Error",
            description: "Something went wrong. Please try again.",
            variant: "destructive"
        })
    }
  }

  return (
    <div className="container mx-auto max-w-2xl py-16 px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <Card>
            <CardHeader className="text-center">
            <CardTitle className="font-headline text-4xl">Share Your Thoughts</CardTitle>
            <CardDescription className="font-body text-lg">
                We value your feedback and are always looking for ways to improve.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                        <Input placeholder="Your Name" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="Tell us what you think..."
                            className="min-h-[120px]"
                            {...field}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Sending..." : "Submit Feedback"}
                </Button>
                </form>
            </Form>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
