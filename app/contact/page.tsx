import Link from "next/link";
import { ContactForm } from "./contact-form";
export const metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <main id="content" className="shell page-content">
      <h1>Contact</h1>
      <p>
        We pride ourselves on fast and accurate responses to visitors inquiries.
        To contact us, use this form. Make sure to read the{" "}
        <Link href="/faq">Frequently Asked Questions</Link> before doing so.
      </p>
      <p>
        Do not use this form for order-related inquiries. Instead, read and
        reply to our recent order-email for customer support.
      </p>
      <p>Please submit your messages in English, thank you.</p>
      <p>Our customer service is available from Monday to Thursday.</p>
      <ContactForm />
    </main>
  );
}
