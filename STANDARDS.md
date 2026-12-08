# UniBuy Engineering Standards: Security, SEO, Scalability

> Save as `docs/STANDARDS.md`. Every task must follow this file as well as `PROJECT_SPEC.md`.
> "Secure" is not a one-time state. These are the minimum standards, checked on every feature
> and again in an independent review before launch.

## 1. Security

### Authentication and sessions
- Auth is handled by Supabase. Never store or log passwords.
- On the server, always verify the user with `supabase.auth.getUser()`. Never trust `getSession()` or any cookie value alone for authorization.
- Protect `/dashboard/**` and `/admin/**` in the Next.js proxy (the file formerly called middleware) **and** again in each server action, route handler, and data query. The proxy is a convenience, never the only check.
- Sellers must verify their email before the dashboard unlocks. Minimum password length 8 or more; turn on leaked-password protection if the plan supports it.
- Admin and moderator accounts require multi-factor authentication.
- Rate-limit login, sign-up, password reset, and verification-code endpoints.

### Authorization
- Row-level security stays on for every table. Every new table ships with RLS and explicit grants in the same migration. No exceptions.
- Roles are read from `user_roles` on the server. Never from user-supplied data, local storage, or JWT claims the user can edit.
- Admin actions run on the server with the service role after a role check, and write to `audit_logs`.
- Write automated tests for the access rules: a visitor cannot read `seller_contacts` or `reviewer_email`; a seller cannot edit another seller's product, change `moderation_status`, or change their own `status`.

### Input and output
- Validate every input on the server with Zod (type, length, format, allowed values). Client validation is only for convenience.
- Use parameterized queries through the Supabase client. Never build SQL from user input.
- React escapes output by default. Never use `dangerouslySetInnerHTML` with user content. The only exception is JSON-LD, which must be serialized with `JSON.stringify` and have `<` escaped.
- Normalize and validate usernames, slugs, phone numbers (E.164), and emails (lowercase).

### Secrets and configuration
- Secrets only in environment variables. The Supabase secret key, Resend key, and Paystack secret key are server-only and never imported in client code.
- `.env.local` is never committed. Turn on GitHub secret scanning and push protection.
- Separate Supabase projects for development and production, with different keys.
- Rotate any key that is ever exposed.

### Browser protections
- Set security headers in `next.config` for all routes: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (disable camera, microphone, geolocation), `X-Frame-Options: DENY` (or `frame-ancestors 'none'` in the CSP).
- Add a Content-Security-Policy. Start in report-only mode, fix violations, then enforce. Allow only the origins the app needs (Supabase, Turnstile, Sentry, image hosts).
- Cookies are `HttpOnly`, `Secure`, and `SameSite=Lax` (handled by the Supabase SSR helpers; do not override).
- Server actions and POST route handlers must verify the request `Origin` matches the site URL.

### Abuse prevention
- Cloudflare Turnstile on sign-up, reviews, reports, and email subscription.
- Rate limits (per IP and per account) on: Contact Seller, review code requests, report submissions, subscription sign-ups, analytics tracking.
- The Contact Seller route returns the WhatsApp link only after the bot check, and never exposes the raw number in page source or public API responses.
- Cap review code attempts, expire codes quickly (10 minutes), store only hashes, and compare in constant time.

### Uploads
- Check file type by content (magic bytes), not just the extension; allow JPEG, PNG, and WebP only; enforce size limits.
- Re-encode images on the server to strip metadata. Photos often contain GPS location, which is a privacy risk for sellers.
- Store files under the owner's folder with random file names. Never trust the original file name.

### Payments (when billing starts)
- Verify the Paystack webhook signature on the raw request body (HMAC SHA-512 with the secret key, header `x-paystack-signature`) before doing anything.
- Make webhook handling idempotent. Confirm each payment by calling Paystack's verify endpoint. Never trust the browser's "payment succeeded" message.
- Never store card details. Paystack handles them.

### Data protection and privacy
- Collect the minimum data. Publish a Privacy Policy and Terms before launch (Nigeria Data Protection Act applies).
- Email subscribers: explicit consent, double opt-in, one-click unsubscribe.
- Provide a way for sellers to delete their account and data.
- Never put personal data (emails, phone numbers) in logs, analytics events, or error reports. Configure Sentry to scrub them.

### Operations
- Run `npm audit` and keep dependencies updated. Turn on Dependabot (or similar) alerts. Pin versions with the lockfile.
- Protect the `main` branch: require pull requests or at least passing checks before deploy.
- Back up the production database (paid Supabase plan with daily backups, and test a restore before launch).
- Add monitoring and alerts: Sentry for errors, uptime monitoring, and alerts on unusual traffic.
- Before launch: an independent security review or penetration test, and a written incident plan (who to contact, how to rotate keys, how to notify users).

## 2. SEO (Google standards)

### Rendering and structure
- All public pages (landing, marketplace, category, product, seller profile) are server-rendered. Content must be in the HTML Google first receives, not loaded only after JavaScript runs.
- `<html lang="en-NG">`. One `<h1>` per page, logical heading order, semantic HTML, descriptive link text.
- Clean, stable URLs: `/s/{username}`, `/product/{slug}`, `/marketplace/{category-slug}`, plus optional `/marketplace/{category-slug}/{city}`. Product slugs end with a short unique id so editing the title never breaks the URL.

### Metadata
- Every public page has a unique `<title>` (under about 60 characters) and meta description (under about 160), set with `generateMetadata` for dynamic pages.
- Canonical URL on every page, built from `NEXT_PUBLIC_SITE_URL`. Filtered or sorted marketplace URLs canonicalize to the clean category URL.
- Open Graph and Twitter card tags with a real preview image (generate with the framework's image route for products and seller profiles).

### Indexing rules
- `sitemap.xml` generated from the database, split into several sitemaps when it passes about 50,000 URLs or 50 MB, with accurate `lastmod`. `robots.txt` references it.
- Index: landing, marketplace, category and city pages, active products, active seller profiles.
- `noindex`: seller profiles with no listings (expired), search result pages with arbitrary queries, dashboard, admin, login, sign-up, dev pages.
- Return **404** (or **410**) for deleted, removed, or suspended content. Keep sold products reachable for a while with availability set to sold out, then retire them.
- Do not let duplicate URLs compete: one canonical address per page.

### Structured data (JSON-LD)
- Landing page: `Organization` and `WebSite` (with a search action once site search exists).
- Product page: `Product` with `offers` (price in NGN, availability, item condition) and a `BreadcrumbList`.
- Seller profile: `Person` or `Organization` as appropriate, plus `BreadcrumbList`.
- Only add review or rating markup where it follows Google's review snippet guidelines. Never mark up content that is not visible on the page. Validate with Google's Rich Results Test.

### Marketplace crawlability
- Infinite scroll alone is not crawlable. Server-render the first page of listings and expose "Load more" as a real link (`<a href="?cursor=...">`) that also works without JavaScript. Category and city pages are the main entry points, and the sitemap is the main discovery path for products.

### Performance and Core Web Vitals (a ranking factor)
- Targets on mobile: LCP under 2.5s, INP under 200ms, CLS under 0.1. Lighthouse above 90 on all four categories.
- Hero image: `priority`, correct `sizes`, modern formats. All other images lazy-loaded with fixed width and height to prevent layout shift.
- Fonts via `next/font` with `display: swap`. Minimal client-side JavaScript; prefer Server Components and keep `"use client"` to small interactive pieces.
- Cache public pages with time-based revalidation, and revalidate on demand when a listing changes.

### After launch
- Verify the domain in Google Search Console, submit the sitemap, and monitor coverage and Core Web Vitals.
- Use the real domain from day one of public sharing, since changing it later costs rankings.
- Mobile-first design is required, because Google indexes the mobile version.

## 3. Scalability

- Stateless app on Vercel (automatic scaling, CDN). No important state in server memory.
- Database: the indexes in the migrations are required. Use cursor pagination on `(created_at, id)`. Never `OFFSET` on large tables, and never `select *` on list queries; select only the columns the page needs.
- Use Supabase connection pooling for server code. Watch slow queries and add indexes as the data grows.
- Analytics are aggregated counters, never one row per event. Roll up old daily rows to monthly.
- Background work (emails, stats rollups, subscription checks) runs through the `email_outbox` queue and scheduled jobs, never inside a user request.
- Images are compressed on upload and served through the image optimizer and CDN.
- Plan for growth: read replicas or a larger database tier, and search moved to a dedicated service only when full-text search becomes slow.
- Load-test the marketplace and product pages before launch.

## 4. Definition of done (every feature)

- [ ] Follows `PROJECT_SPEC.md` and this file
- [ ] Inputs validated on the server; authorization checked on the server
- [ ] RLS and grants correct for any new table or column
- [ ] No secrets, personal data, or sensitive values in client code, logs, or events
- [ ] Public pages: server-rendered, unique metadata, canonical, structured data where relevant
- [ ] Mobile first, accessible, with loading, empty, and error states
- [ ] Images optimized with fixed dimensions
- [ ] `npm run typecheck` and `npm run build` pass
- [ ] Reviewed for the abuse cases: what if someone calls this endpoint 10,000 times, or with someone else's id?
