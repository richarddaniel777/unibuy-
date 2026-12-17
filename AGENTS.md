<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Standards

- Read "C:\Users\Richard Ej\Documents\unibuy-\STANDARDS.md" before every task and follow it. It covers security, SEO and scalability.
- Every new table needs row-level security and explicit grants in the same migration.
- Never trust the client. Validate all input on the server with Zod, and check the user with supabase.auth.getUser() on the server for every protected action.
- Public pages are server-rendered with unique metadata, a canonical URL, and structured data where relevant. Private pages (dashboard, admin, login, sign-up) are noindex.
- Images always have fixed dimensions; only the main hero image uses priority loading.
- Before finishing any task, check it against the "Definition of done" list in /docs/STANDARDS.md and mention anything you could not meet.
- Every page and server action under /dashboard must start with requireOnboardedSeller() from src/lib/auth/session.ts. Never rely only on the proxy or a layout.