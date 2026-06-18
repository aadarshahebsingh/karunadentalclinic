"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { useLanguage } from "@/components/shared/LanguageProvider";
import {
  SectionHeader,
  SectionWrapper,
} from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";
import type { ContactFormData } from "@/lib/validations/contact";
import {
  buildContactMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp-message";

function ContactForm() {
  const { t, lang } = useLanguage();

  const contactSchema = z.object({
    name: z
      .string()
      .min(2, t("validation.nameMin", "Name must be at least 2 characters"))
      .regex(/^[a-zA-Z\s]+$/, t("validation.nameAlpha", "Letters and spaces only")),
    email: z.string().email(t("validation.emailInvalid", "Please enter a valid email address")),
    message: z
      .string()
      .min(10, t("validation.msgMin", "Message must be at least 10 characters"))
      .max(500, t("validation.msgMaxContact", "Maximum 500 characters")),
  });

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const whatsappUrl = buildWhatsAppUrl(buildContactMessage(data, lang));
    toast.success(t("toast.redirect", "Redirecting you to WhatsApp..."));

    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("contact.nameLabel", "Name *")}</FormLabel>
              <FormControl>
                <Input placeholder={t("contact.namePlaceholder", "Your name")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("contact.emailLabelField", "Email *")}</FormLabel>
              <FormControl>
                <Input type="email" placeholder={t("contact.emailPlaceholder", "you@email.com")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("contact.messageLabel", "Message *")}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t("contact.messagePlaceholder", "How can we help you?")}
                  className="min-h-[120px] resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full"
          disabled={!form.formState.isValid || form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="animate-spin" />
              {t("contact.sending", "Sending...")}
            </>
          ) : (
            t("contact.sendBtn", "Send Message")
          )}
        </Button>
      </form>
    </Form>
  );
}

export function Contact() {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        eyebrow={t("contact.eyebrow", "Get in Touch")}
        title={t("contact.title", "Contact Us")}
        description={t("contact.description", "Have a question? We'd love to hear from you.")}
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-3xl border border-beige bg-ivory p-6 shadow-soft md:p-8">
          <h3 className="font-display text-xl font-medium text-charcoal">
            {t("contact.formTitle", "Send a Message")}
          </h3>
          <p className="mt-2 text-sm text-muted-gray">
            {t("contact.formSub", "For general inquiries — to book an appointment, use the Book Appointment button.")}
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-beige bg-ivory p-5 shadow-soft">
              <MapPin className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-medium text-charcoal">
                {t("contact.addressLabel", "Address")}
              </h4>
              <p className="mt-1 text-sm text-muted-gray">
                {siteConfig.contact.address.line1}
                <br />
                {siteConfig.contact.address.line2}
              </p>
            </div>
            <div className="rounded-2xl border border-beige bg-ivory p-5 shadow-soft">
              <Phone className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-medium text-charcoal">
                {t("contact.phoneLabel", "Phone")}
              </h4>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="mt-1 text-sm text-muted-gray hover:text-gold"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-beige bg-ivory p-5 shadow-soft">
              <Mail className="h-5 w-5 text-gold" />
              <h4 className="mt-3 font-medium text-charcoal">
                {t("contact.emailLabel", "Email")}
              </h4>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-1 text-sm text-muted-gray hover:text-gold"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="rounded-2xl border border-beige bg-ivory p-5 shadow-soft">
              <h4 className="font-medium text-charcoal">
                {t("contact.hoursLabel", "Business Hours")}
              </h4>
              <div className="mt-2 space-y-1 text-sm text-muted-gray">
                <p>{siteConfig.businessHours.weekdays.label}</p>
                <p>{siteConfig.businessHours.saturday.label}</p>
                <p>{siteConfig.businessHours.sunday.label}</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-beige shadow-soft">
            <iframe
              src={siteConfig.contact.googleMapsEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Karuna Dental Clinic location"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
