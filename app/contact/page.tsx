import type { Metadata } from "next";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book Arrshan for commercial brand films, weddings, automotive shoots, music videos, and content production in Erode & Coimbatore.",
};

export default function ContactPage() {
  return <ContactFormClient />;
}
