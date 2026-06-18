import { z } from "zod";

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .regex(/^[a-zA-Z\s]+$/, "Letters and spaces only"),
  phone: z
    .string()
    .regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number"),
  age: z
    .string()
    .optional()
    .refine(
      (val) =>
        !val ||
        val === "" ||
        (/^\d+$/.test(val) && Number(val) >= 1 && Number(val) <= 120),
      "Age must be between 1 and 120"
    ),
  service: z.string().min(1, "Please select a service"),
  preferredDate: z.date({ message: "Please select a date" }),
  preferredTime: z.string().min(1, "Please select a time"),
  message: z.string().max(200, "Maximum 200 characters").optional(),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;
