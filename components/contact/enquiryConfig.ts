import { contact, consultation, practiceAreas, ui } from "@/data/template-app.json";
import type { EnquiryConfig } from "./EnquiryForm";

export function enquiryConfig(kind: "contact" | "consultation"): EnquiryConfig {
  return {
    email: contact.office.email,
    submit: kind === "consultation" ? consultation.submit : contact.submit,
    labels: contact.labels,
    messageHint: contact.messageHint,
    practices: practiceAreas.items.map(({ slug, title }) => ({ slug, title })),
    formats: consultation.options,
    notice: consultation.notice,
    privacy: consultation.privacy,
    text: ui.form,
  };
}
