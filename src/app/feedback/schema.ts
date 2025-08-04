
import { z } from "zod";

export const feedbackFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

export type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;
