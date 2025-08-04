
"use server";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { FeedbackFormValues } from "./schema";

export async function submitFeedback(data: FeedbackFormValues) {
  try {
    await addDoc(collection(db, "feedback"), {
      ...data,
      submittedAt: serverTimestamp(),
    });
    return { success: true, message: "Thank you for your feedback!" };
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
