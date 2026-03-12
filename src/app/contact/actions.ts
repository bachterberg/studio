"use server";

import { z } from "zod";
import { EMAIL_ADDRESS } from "@/lib/constants";

const formSchema = z.object({
  name: z.string(),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string(),
  service: z.string(),
  details: z.string(),
});

type FormState = {
  success: boolean;
  message: string;
}

export async function handleContactFormSubmission(
  values: z.infer<typeof formSchema>
): Promise<FormState> {
  const parsed = formSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid form data.",
    };
  }

  // In a real application, you would send an email here.
  // For this example, we'll just log the data to the console.
  console.log("New contact form submission:");
  console.log(`  To: ${EMAIL_ADDRESS}`);
  console.log("  From: Level 3 Industrial Website");
  console.log("  Data:", parsed.data);

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    success: true,
    message: "Form submitted successfully.",
  };
}
