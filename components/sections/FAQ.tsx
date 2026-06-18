"use client";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/faq";

export function FAQ() {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="faq" background="beige">
      <SectionHeader
        eyebrow={t("faq.eyebrow", "Questions")}
        title={t("faq.title", "Frequently Asked Questions")}
        description={t("faq.description", "Everything you need to know before your visit.")}
      />

      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-3xl rounded-2xl border border-beige bg-ivory px-6 shadow-soft"
      >
        {faqItems.map((item) => {
          const num = item.id.replace("faq-", "");
          return (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{t(`faq.q${num}`, item.question)}</AccordionTrigger>
              <AccordionContent>{t(`faq.a${num}`, item.answer)}</AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </SectionWrapper>
  );
}
