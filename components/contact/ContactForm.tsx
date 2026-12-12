import { EnquiryForm } from "./EnquiryForm";
import { enquiryConfig } from "./enquiryConfig";

export function ContactForm() {
  return <EnquiryForm kind="contact" config={enquiryConfig("contact")} />;
}
