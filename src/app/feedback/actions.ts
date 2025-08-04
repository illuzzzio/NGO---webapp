
"use server";

import { z } from "zod";

export const feedbackFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

export type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;

export async function submitFeedback(data: FeedbackFormValues) {
  // Here you would typically send the data to your backend, an email service, or a database.
  // For this demo, we'll just log it to the console.
  console.log("Feedback received:", data);
  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: "Thank you for your feedback!" };
}
