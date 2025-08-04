
"use server";

import type { FeedbackFormValues } from "./schema";

export async function submitFeedback(data: FeedbackFormValues) {
  // Here you would typically send the data to your backend, an email service, or a database.
  // For this demo, we'll just log it to the console.
  console.log("Feedback received:", data);
  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true, message: "Thank you for your feedback!" };
}
