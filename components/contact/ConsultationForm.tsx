import { EnquiryForm } from "./EnquiryForm";
import { enquiryConfig } from "./enquiryConfig";

export function ConsultationForm({ practice }: { practice?: string }) {
  return (
    <EnquiryForm kind="consultation" practice={practice} config={enquiryConfig("consultation")} />
  );
}
