import { parsePhoneNumberFromString } from "libphonenumber-js";
import { z } from "zod";

export const RESERVED_USERNAMES = [
  "admin",
  "administrator",
  "login",
  "logout",
  "signup",
  "register",
  "dashboard",
  "api",
  "product",
  "products",
  "marketplace",
  "store",
  "settings",
  "support",
  "help",
  "about",
  "terms",
  "privacy",
  "unibuy",
  "null",
  "undefined",
  "moderator",
] as const;

const reservedUsernameSet: ReadonlySet<string> = new Set(RESERVED_USERNAMES);

export const displayNameSchema = z
  .string()
  .trim()
  .min(2, "Enter your store name (2 to 60 characters)")
  .max(60, "Enter your store name (2 to 60 characters)");

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Username must be at least 3 characters")
  .max(30, "Username must be 30 characters or fewer")
  .regex(/^[a-z0-9_]+$/, "Use only letters, numbers, and underscores")
  .refine((username) => !reservedUsernameSet.has(username), {
    message: "This username is reserved",
  });

export const citySchema = z
  .string()
  .trim()
  .min(2, "City must be at least 2 characters")
  .max(60, "City must be 60 characters or fewer");

export const areaSchema = z
  .string()
  .trim()
  .min(2, "Area must be at least 2 characters")
  .max(80, "Area must be 80 characters or fewer");

export const campusSchema = z.string().trim().max(80, "Campus must be 80 characters or fewer").optional();

export const whatsappSchema = z
  .string()
  .trim()
  .transform((value, context) => {
    const phoneNumber = parsePhoneNumberFromString(value, "NG");

    if (!phoneNumber?.isValid()) {
      context.addIssue({ code: z.ZodIssueCode.custom, message: "Enter a valid WhatsApp number" });
      return z.NEVER;
    }

    return phoneNumber.number;
  });

export const onboardingSchema = z.object({
  displayName: displayNameSchema,
  username: usernameSchema,
  city: citySchema,
  area: areaSchema,
  campus: campusSchema,
  whatsapp: whatsappSchema,
});

export type OnboardingInput = z.input<typeof onboardingSchema>;
export type OnboardingData = z.output<typeof onboardingSchema>;

/** Capitalizes the first character of each whitespace-separated word. */
export function capitalizeWords(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("en-NG")
    .replace(/(^|\s)(\p{L})/gu, (_match, separator: string, letter: string) =>
      separator + letter.toLocaleUpperCase("en-NG"),
    );
}

/** Applies consistent title casing to city and area values. */
export function formatCityAndArea(city: string, area: string) {
  return {
    city: capitalizeWords(city),
    area: capitalizeWords(area),
  };
}
