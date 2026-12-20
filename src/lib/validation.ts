import { z } from "zod";
import { planIds } from "@/config/plans";

/**
 * One set of rules, used by the forms in the browser (for quick feedback) and
 * again by the API routes on the server (the version that actually counts).
 *
 * Error messages are short codes such as "required" or "email". The forms look
 * them up in `content/en.ts`, which keeps every sentence translatable.
 */

export const interestKeys = ["software", "architecture", "devops", "security", "ai", "data", "management", "learning"] as const;
export const heardFromKeys = ["friend", "whatsapp", "instagram", "facebook", "linkedin", "university", "event", "other"] as const;
export const partnershipTypeKeys = ["venue", "coworking", "library", "university", "sponsor", "company", "other"] as const;

const required = "required";
const tooLong = "tooLong";

const text = (max: number) => z.string().trim().min(1, required).max(max, tooLong);
const optionalText = (max: number) => z.string().trim().max(max, tooLong).default("");

const email = z.string().trim().min(1, required).max(254, tooLong).pipe(z.email("email"));

const phone = z
  .string()
  .trim()
  .min(1, required)
  .max(30, tooLong)
  .refine((value) => /^\+?[\d\s\-()]+$/.test(value) && value.replace(/\D/g, "").length >= 8 && value.replace(/\D/g, "").length <= 15, "phone");

const optionalPhone = z
  .string()
  .trim()
  .max(30, tooLong)
  .default("")
  .refine((value) => value === "" || (/^\+?[\d\s\-()]+$/.test(value) && value.replace(/\D/g, "").length >= 8 && value.replace(/\D/g, "").length <= 15), "phone");

/** Hidden field that real people never fill in. Bots usually do. */
const honeypot = z.string().max(200).optional().default("");

export const registrationSchema = z.object({
  fullName: text(120),
  email,
  whatsapp: phone,
  profession: text(120),
  city: text(120),
  plan: z.enum(planIds, "required"),
  interests: z.array(z.enum(interestKeys)).max(interestKeys.length).default([]),
  heardFrom: z.enum(heardFromKeys, "required"),
  message: optionalText(1000),
  acceptTerms: z.boolean().refine((v) => v === true, "terms"),
  website: honeypot,
});
export type RegistrationInput = z.infer<typeof registrationSchema>;

export const eventRegistrationSchema = z.object({
  eventId: text(80),
  fullName: text(120),
  email,
  whatsapp: phone,
  website: honeypot,
});
export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;

export const bookSuggestionSchema = z.object({
  title: text(160),
  author: optionalText(160),
  reason: optionalText(800),
  name: optionalText(120),
  email: z
    .string()
    .trim()
    .max(254, tooLong)
    .default("")
    .refine((v) => v === "" || z.email().safeParse(v).success, "email"),
  website: honeypot,
});
export type BookSuggestionInput = z.infer<typeof bookSuggestionSchema>;

export const partnershipSchema = z.object({
  organisation: text(160),
  contactPerson: text(120),
  email,
  phone: optionalPhone,
  location: text(160),
  type: z.enum(partnershipTypeKeys, "required"),
  capacity: z
    .string()
    .trim()
    .max(10, tooLong)
    .default("")
    .refine((v) => v === "" || /^\d{1,5}$/.test(v), "invalid"),
  details: optionalText(1500),
  website: honeypot,
});
export type PartnershipInput = z.infer<typeof partnershipSchema>;

export const contactSchema = z.object({
  name: text(120),
  email,
  message: text(2000),
  website: honeypot,
});
export type ContactInput = z.infer<typeof contactSchema>;

export type SubmissionKind = "registration" | "event-registration" | "book-suggestion" | "partnership" | "contact";


/** Turns a Zod error into `{ fieldName: "code" }`, one code per field. */
export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in result)) {
      const code = issue.message;
      result[key] = /^[a-zA-Z]+$/.test(code) && code.length < 16 ? code : "invalid";
    }
  }
  return result;
}
