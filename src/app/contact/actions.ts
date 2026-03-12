"use server";

import { z } from "zod";
import { COMPANY_NAME, EMAIL_ADDRESS } from "@/lib/constants";
import nodemailer from "nodemailer";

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
  const { name, company, email, phone, service, details } = parsed.data;

  // Create a transporter object using SMTP transport.
  // You need to set SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, and SMTP_PASS in your .env file.
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true', // use true for port 465, false for others
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"${COMPANY_NAME} Website" <${process.env.SMTP_USER}>`,
    to: EMAIL_ADDRESS,
    replyTo: email,
    subject: `New Contact Form Submission: ${service}`,
    text: `You have received a new message from the ${COMPANY_NAME} website contact form.

Name: ${name}
Company: ${company || 'N/A'}
Email: ${email}
Phone: ${phone}
Service of Interest: ${service}

Details:
${details}
`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Company:</strong> ${company || 'N/A'}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
      <p><strong>Service of Interest:</strong> ${service}</p>
      <h3>Details:</h3>
      <p>${details.replace(/\n/g, '<br>')}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Contact form email sent successfully.");
    return {
      success: true,
      message: "Form submitted successfully.",
    };
  } catch (error) {
    console.error("Error sending contact form email:", error);
    return {
      success: false,
      message: "An error occurred while sending your message. Please try again later.",
    };
  }
}
