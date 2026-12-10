import { z } from "zod";

if (typeof window !== "undefined") {
  throw new Error("env.server.ts must never be imported in client code.");
}

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  RESEND_API_KEY: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  SENTRY_DSN: z.string().optional(),
});

export const serverEnv = serverEnvSchema.parse(process.env);
