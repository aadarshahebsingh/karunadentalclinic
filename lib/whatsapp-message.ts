import { format } from "date-fns";

import { siteConfig } from "./site-config";
import type { AppointmentFormData } from "./validations/appointment";
import type { ContactFormData } from "./validations/contact";

export function buildAppointmentMessage(
  data: AppointmentFormData,
  lang: "en" | "hi" = "en"
): string {
  const isEn = lang === "en";
  const dateStr = format(data.preferredDate, "EEEE, MMMM d, yyyy");
  const age =
    data.age && data.age !== ""
      ? isEn
        ? `Age: ${data.age}`
        : `उम्र: ${data.age}`
      : null;

  return [
    isEn
      ? `Hello ${siteConfig.name}, I would like to book an appointment.`
      : `नमस्ते ${siteConfig.name}, मैं एक अपॉइंटमेंट बुक करना चाहता हूँ।`,
    "",
    isEn ? `Name: ${data.fullName}` : `नाम: ${data.fullName}`,
    isEn ? `Phone: ${data.phone}` : `फ़ोन: ${data.phone}`,
    age,
    isEn ? `Service: ${data.service}` : `सेवा: ${data.service}`,
    isEn ? `Preferred Date: ${dateStr}` : `पसंदीदा तारीख: ${dateStr}`,
    isEn ? `Preferred Time: ${data.preferredTime}` : `पसंदीदा समय: ${data.preferredTime}`,
    data.message
      ? isEn
        ? `Notes: ${data.message}`
        : `टिप्पणी: ${data.message}`
      : null,
    "",
    isEn
      ? "Please confirm my slot. Thank you!"
      : "कृपया मेरे स्लॉट की पुष्टि करें। धन्यवाद!",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildContactMessage(
  data: ContactFormData,
  lang: "en" | "hi" = "en"
): string {
  const isEn = lang === "en";
  return [
    isEn
      ? `Hello ${siteConfig.name}, I have a general inquiry.`
      : `नमस्ते ${siteConfig.name}, मुझे सामान्य पूछताछ करनी है।`,
    "",
    isEn ? `Name: ${data.name}` : `नाम: ${data.name}`,
    isEn ? `Email: ${data.email}` : `ईमेल: ${data.email}`,
    isEn ? `Message: ${data.message}` : `संदेश: ${data.message}`,
    "",
    isEn
      ? "Please get back to me at your earliest convenience. Thank you!"
      : "कृपया यथाशीघ्र मुझसे संपर्क करें। धन्यवाद!",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  // wa.me gracefully falls back to WhatsApp Web on desktop without the app installed
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encoded}`;
}
