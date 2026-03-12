import { COMPANY_NAME, EMAIL_ADDRESS } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY_NAME}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-card">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto">
          <header className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-muted-foreground">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </header>
          
          <main className="mt-12 prose prose-invert prose-headings:font-headline prose-headings:text-foreground prose-a:text-primary max-w-none">
            <p>
              {COMPANY_NAME} ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>

            <h2>Data Collection</h2>
            <p>
              We collect information that you voluntarily provide to us when you fill out our contact form. This information may include:
            </p>
            <ul>
              <li>Your Name</li>
              <li>Company Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Information related to your service needs and project details</li>
            </ul>
            
            <h2>Contact Form Data Usage</h2>
            <p>
              The information you provide through our contact form is used solely for the purpose of responding to your inquiry. This may include:
            </p>
            <ul>
              <li>Contacting you to discuss your project or service request.</li>
              <li>Providing you with a quote or additional information about our services.</li>
              <li>Internal record-keeping related to client communications.</li>
            </ul>
            <p>
              We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.
            </p>

            <h2>Cookie Notice</h2>
            <p>
              Our website may use "cookies" to enhance your experience. A cookie is a small file placed on your device. You may choose to set your web browser to refuse cookies, or to alert you when cookies are being sent. If you do so, note that some parts of the site may not function properly. We use cookies for analytical purposes to understand how our website is being used and to improve user experience.
            </p>

            <h2>Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
            </p>

            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}
