"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { useAppointment } from "@/components/appointment/AppointmentProvider";
import { useLanguage } from "@/components/shared/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";
import { serviceCategories, servicesByCategory, type ServiceCategory } from "@/lib/services";
import { generateTimeSlots } from "@/lib/time-slots";
import { cn } from "@/lib/utils";
import type { AppointmentFormData } from "@/lib/validations/appointment";
import {
  buildAppointmentMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp-message";

interface AppointmentFormProps {
  onSuccess?: () => void;
}

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export function AppointmentForm({ onSuccess }: AppointmentFormProps) {
  const { prefillService, closeAppointment } = useAppointment();
  const { t, lang } = useLanguage();

  const appointmentSchema = z.object({
    fullName: z
      .string()
      .min(2, t("validation.nameMin", "Name must be at least 2 characters"))
      .regex(/^[a-zA-Z\s]+$/, t("validation.nameAlpha", "Letters and spaces only")),
    phone: z
      .string()
      .regex(indianPhoneRegex, t("validation.phoneInvalid", "Enter a valid 10-digit Indian mobile number")),
    age: z
      .string()
      .optional()
      .refine(
        (val) =>
          !val ||
          val === "" ||
          (/^\d+$/.test(val) && Number(val) >= 1 && Number(val) <= 120),
        t("validation.ageRange", "Age must be between 1 and 120")
      ),
    service: z.string().min(1, t("validation.serviceReq", "Please select a service")),
    preferredDate: z.date({ message: t("validation.dateReq", "Please select a date") }),
    preferredTime: z.string().min(1, t("validation.timeReq", "Please select a time")),
    message: z.string().max(200, t("validation.msgMax", "Maximum 200 characters")).optional(),
  });

  const form = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      phone: "",
      age: "",
      service: prefillService ?? "",
      preferredDate: undefined,
      preferredTime: "",
      message: "",
    },
  });

  const { isSubmitting, isValid } = form.formState;
  const selectedDate = form.watch("preferredDate");
  const messageValue = form.watch("message") ?? "";

  useEffect(() => {
    if (prefillService) {
      form.setValue("service", prefillService, { shouldValidate: true });
    }
  }, [prefillService, form]);

  const timeSlots = selectedDate
    ? generateTimeSlots(selectedDate.getDay())
    : [];

  useEffect(() => {
    if (selectedDate) {
      form.setValue("preferredTime", "");
    }
  }, [selectedDate, form]);

  const isDateDisabled = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return (
      date < today ||
      siteConfig.businessHours.closedDays.includes(date.getDay())
    );
  };

  const getCategoryKey = (cat: ServiceCategory) => {
    switch (cat) {
      case "General Dentistry": return "general";
      case "Cosmetic Dentistry": return "cosmetic";
      case "Restorative Dentistry": return "restorative";
      case "Root Canal Treatments": return "rct";
      case "Implants": return "implants";
      case "Orthodontics": return "orthodontics";
      case "Pediatric Dentistry": return "pediatric";
      case "Oral Surgery": return "surgery";
      case "Preventive Care": return "preventive";
      case "Emergency Dentistry": return "emergency";
      default: return "general";
    }
  };

  const onSubmit = async (data: AppointmentFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const url = buildWhatsAppUrl(buildAppointmentMessage(data, lang));
    toast.success(t("toast.redirect", "Redirecting you to WhatsApp..."));

    const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }

    onSuccess?.();
    closeAppointment();
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("modal.nameLabel", "Full Name *")}</FormLabel>
              <FormControl>
                <Input placeholder={t("modal.namePlaceholder", "Your full name")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("modal.phoneLabel", "Phone Number *")}</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    placeholder={t("modal.phonePlaceholder", "+91 98765 43210")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("modal.ageLabel", "Age")}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    inputMode="numeric"
                    placeholder={t("modal.agePlaceholder", "Optional")}
                    {...field}
                    value={field.value ?? ""}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("modal.serviceLabel", "Service Required *")}</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t("modal.servicePlaceholder", "Select a service")} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {serviceCategories.map((category) => (
                    <SelectGroup key={category}>
                      <SelectLabel>
                        {t(`services.${getCategoryKey(category)}`, category)}
                      </SelectLabel>
                      {servicesByCategory[category].map((service) => (
                        <SelectItem key={service.slug} value={service.name}>
                          {t(`services.${service.slug}.name`, service.name)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="preferredDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("modal.dateLabel", "Preferred Date *")}</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start rounded-xl border-beige bg-ivory pl-3 text-left font-normal",
                          !field.value && "text-muted-gray"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-gold" />
                        {field.value
                          ? format(field.value, "PPP")
                          : t("modal.datePlaceholder", "Pick a date")}
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={isDateDisabled}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("modal.timeLabel", "Preferred Time *")}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  disabled={!selectedDate || timeSlots.length === 0}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          !selectedDate
                            ? t("modal.timePlaceholderFirst", "Select date first")
                            : timeSlots.length === 0
                              ? t("modal.timePlaceholderClosed", "Closed on this day")
                              : t("modal.timePlaceholderSelect", "Select time")
                        }
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("modal.msgLabel", "Message / Notes")}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t("modal.msgPlaceholder", "Any additional information...")}
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <p className="text-xs text-muted-gray">
                {messageValue.length}/200 {t("modal.charCount", "characters")}
              </p>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" />
              {t("modal.submittingBtn", "Preparing your request...")}
            </>
          ) : (
            t("modal.submitBtn", "Book via WhatsApp")
          )}
        </Button>
      </form>
    </Form>
  );
}
