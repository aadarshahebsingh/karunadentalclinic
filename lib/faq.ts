export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "How much does a dental checkup cost?",
    answer:
      "Our comprehensive dental checkup starts at ₹500, which includes examination and consultation. Additional procedures like X-rays or cleaning are priced separately and discussed transparently before treatment.",
  },
  {
    id: "faq-2",
    question: "Do you accept dental insurance?",
    answer:
      "Yes, we work with most major dental insurance providers. Please bring your insurance card to your appointment and our team will help verify your coverage and benefits.",
  },
  {
    id: "faq-3",
    question: "Are dental treatments painful?",
    answer:
      "We prioritize painless treatments using modern anesthesia techniques and gentle approaches. Most patients report minimal to no discomfort during and after procedures.",
  },
  {
    id: "faq-4",
    question: "How do I reschedule my appointment?",
    answer:
      "You can reschedule by calling us, messaging on WhatsApp, or using the appointment form on our website. We request at least 24 hours notice for rescheduling.",
  },
  {
    id: "faq-5",
    question: "Do you accept emergency walk-ins?",
    answer:
      "Yes, we reserve slots for dental emergencies every day. Call us immediately for toothaches, broken teeth, or trauma — we'll do our best to see you the same day.",
  },
  {
    id: "faq-6",
    question: "How long does a root canal take?",
    answer:
      "Single-sitting root canals typically take 45–90 minutes. Complex cases may require 2–3 visits. Your dentist will provide a personalized timeline during consultation.",
  },
  {
    id: "faq-7",
    question: "Are dental implants safe?",
    answer:
      "Dental implants have a success rate above 95% and are considered the gold standard for tooth replacement. Our surgeons use premium implant systems with proven long-term results.",
  },
  {
    id: "faq-8",
    question: "What should I bring to my first visit?",
    answer:
      "Please bring a valid ID, any previous dental records or X-rays, your insurance card if applicable, and a list of current medications.",
  },
  {
    id: "faq-9",
    question: "Do you treat children?",
    answer:
      "Absolutely! We have a dedicated pediatric dentist and a child-friendly environment designed to make dental visits comfortable and even enjoyable for young patients.",
  },
  {
    id: "faq-10",
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, all major credit/debit cards, UPI, and offer flexible EMI options for larger treatments. Transparent pricing is provided before any procedure begins.",
  },
];
