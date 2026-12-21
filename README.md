# T-Book Club website

A warm, editorial website for a technical book club in Egypt. Built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as **static files** so it can be hosted on GitHub Pages. No database, no accounts, no servers to run.

## Run it locally

```bash
npm install
cp .env.example .env.local      # then edit the values
npm run dev                     # http://127.0.0.1:3000
```

Check what GitHub Pages will serve (the real static export):

```bash
npm run build
npm run preview                 # serves ./out at http://127.0.0.1:3000
```

If you built with a base path (see below), open the address the preview prints, for example `http://127.0.0.1:3000/book-club/`.

Checks before every release (the workflow runs the same ones):

```bash
npm run typecheck
npm run lint
npm run build
```

## Hosting on GitHub Pages

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) works like this:

1. You push to `main`.
2. GitHub Actions installs, type-checks, lints, audits dependencies and builds the static site.
3. It replaces the contents of the **`production`** branch with the built files. The branch is created on the first run.
4. GitHub Pages serves the `production` branch.

### One-time setup

1. Push this project to GitHub (default branch `main`).
2. **Settings → Actions → General → Workflow permissions**: choose *Read and write permissions* (the publish job needs to push to `production`). Only that job asks for write access.
3. Push to `main` (or run the workflow by hand from the **Actions** tab). Wait for it to finish once so the `production` branch exists.
4. **Settings → Pages → Build and deployment**: Source *Deploy from a branch*, Branch **`production`**, folder **`/ (root)`**. Save.
5. After a minute the site is live at `https://<owner>.github.io/<repository>/`.

Notes:

- **Private repositories** need a paid GitHub plan to use Pages.
- The `production` branch is generated output. Never edit it by hand: the next deploy overwrites it.
- Each deploy adds one commit to `production`, so it keeps a history of what was published.

### Addresses and custom domain

The workflow works out the address on its own:

| Situation | Result |
| --- | --- |
| Normal repository, for example `book-club` | `https://<owner>.github.io/book-club/` (base path `/book-club`) |
| Repository named `<owner>.github.io` | `https://<owner>.github.io/` (no base path) |
| Repository variable `CUSTOM_DOMAIN` set | `https://<your-domain>/` and a `CNAME` file is written for you |

For a custom domain, add the variable (below), point your DNS at GitHub Pages as described in GitHub's documentation, then enable *Enforce HTTPS* in **Settings → Pages**.

### Settings the workflow reads

Add them in **Settings → Secrets and variables → Actions → Variables**. These are **variables, not secrets**: everything starting with `NEXT_PUBLIC_` is bundled into the public website, so never put anything private here.

| Variable | Meaning |
| --- | --- |
| `CUSTOM_DOMAIN` | For example `club.example.com`. Leave unset to use `github.io`. |
| `SUBMISSIONS_URL` | Optional. Where the forms post. Defaults to the Formspree form in the workflow (see below). |
| `PAYMENTS_ENABLED` | `true` only when your backend returns real checkout links. |
| `CONTACT_EMAIL`, `WHATSAPP_NUMBER` | Public contact details. WhatsApp: digits only with country code, like `201001234567`. |
| `INSTAGRAM_URL`, `FACEBOOK_URL`, `LINKEDIN_URL` | Full profile addresses. |

Changing a variable needs a new deploy: push to `main` or re-run the workflow.

### What static hosting changes

GitHub Pages only serves files, so:

- There is no server code. Forms send to a backend you host separately (next section).
- There are no custom HTTP response headers (for example Content-Security-Policy). If you need them, put the site behind a service such as Cloudflare in front of your custom domain.
- Images are not resized automatically. Resize and compress photos before adding them to `public/photos/`.
- The share images are static files: [`public/og-ar.png`](public/og-ar.png) for the Arabic pages and [`public/og.png`](public/og.png) for English. Replace them to change how links look on WhatsApp and social media. Both are 1200×630.
- The pricing, books, events and copy are built into the pages. To change them, edit the files below and push to `main`.

## Where to change things

| What | File |
| --- | --- |
| Brand name, tagline, social links, contact details | [`src/config/site.ts`](src/config/site.ts) and the variables above |
| Brand colours and fonts | [`src/app/globals.css`](src/app/globals.css) (`@theme` block) |
| Prices, months, savings, what is included | [`src/config/plans.ts`](src/config/plans.ts) |
| Books, authors, reading status, cover colours | [`src/config/books.ts`](src/config/books.ts) |
| Events (empty on purpose) | [`src/config/events.ts`](src/config/events.ts) |
| Meeting day, time, venue, step durations | [`src/config/meeting.ts`](src/config/meeting.ts) |
| Founder and team (empty on purpose) | [`src/config/team.ts`](src/config/team.ts) |
| All wording, FAQ, privacy and terms drafts | [`src/content/ar.ts`](src/content/ar.ts) (Arabic, default) and [`src/content/en.ts`](src/content/en.ts) (English) |

The brand name is written as `{club}` / `{fullName}` in the copy, so renaming the club is a one-line change in `site.ts`.

### Going from "planned" to "confirmed"

The site is honest by default. Nothing is presented as final until you say so:

- `pricingConfirmed` in `site.ts` is `false`. The membership section says prices are planned. Set it to `true` once prices and inclusions are final.
- Each item in `inclusions` (books, food, special events, other expenses) is `"tbc"`. Change it to `"included"` or `"separate"` and the text updates.
- FAQ answers flagged `tbc: true` show "To be announced before launch". Remove the flag once decided.
- Meeting day, time, length and venue show "To be announced" until filled in.
- The privacy policy and terms are **drafts**. Have them reviewed before launch.

### Photos

Put real photos in `public/photos/`. Set `siteConfig.photos.hero` for the hero and add `photo` entries in `team.ts`, using paths like `/photos/founder.jpg`. Until then the site uses its own hand-drawn illustrations. Book covers are original typographic designs. Add official covers only with permission.

## Forms on a static site

There are five forms: join the club, event sign-up, book suggestion, partnership request and contact. The browser validates them, then sends them straight to the address in `NEXT_PUBLIC_SUBMISSIONS_URL`. **Without that address the forms tell visitors that sending is not available yet and point to WhatsApp or email. Nothing is faked.**

### Formspree (the default)

The workflow is set up to use the Formspree form `https://formspree.io/f/xbgyzgwy`. A Formspree form address is public by design, so it is safe in the website. To use a different form, set the `SUBMISSIONS_URL` repository variable.

The site posts to Formspree with a plain `fetch` call rather than the `@formspree/react` package. All five forms already share one submit hook with their own validation, honeypot and status handling, and the package would add a dependency without adding anything they need.

Every submission arrives as a flat set of fields. `kind` says which form it came from (`registration`, `event-registration`, `book-suggestion`, `partnership`, `contact`), and the email subject is `T-Book Club: <kind>`, so partnership requests stay apart from membership registrations in your inbox. Lists such as technical interests are joined with commas.

Set these up in the Formspree dashboard:

- **Allowed domains.** Restrict the form to your site's domain so others can't post to it. Add `localhost` only while testing.
- **Spam protection.** Turn on Formspree's spam filtering. The forms also carry a hidden honeypot field.
- **Notifications.** Add the email addresses that should receive submissions. Submit once yourself to confirm the form.
- **Plan limits.** Free plans cap monthly submissions. Check the limit against your expected sign-ups.

What Formspree does not do: it does not create payment checkouts or track membership status. It stores messages and emails them to you. The confirmation screen therefore shows "interest received" and "payment not started". It never says anything is paid or confirmed. To take payments later, put a small backend in front (the contract below) and point `SUBMISSIONS_URL` at it.

### Using your own backend instead

The single place in the website that knows this contract is [`src/components/forms/use-submit.ts`](src/components/forms/use-submit.ts). A backend holds secrets and does the checks the browser can't: re-validate the data, rate-limit, store it, send emails, and hold any payment keys. Good fits: a small serverless function, Google Apps Script, Make or Zapier, Airtable.

**Request:** `POST` to your URL with `Content-Type: application/json` and a flat body:

```json
{
  "_subject": "T-Book Club: registration",
  "kind": "registration",
  "submittedAt": "2026-12-20T18:00:00.000Z",
  "fullName": "…",
  "email": "…",
  "plan": "monthly"
}
```

**Response:**

| Status | Meaning on the website |
| --- | --- |
| `2xx` + optional JSON `{ "reference", "registrationStatus", "paymentStatus", "checkoutUrl" }` | Success. Missing fields default to `interest_received` and `not_started`. |
| `422` or `400` + `{ "fields": { "email": "email" } }`, or Formspree's `{ "errors": [{ "field", "code" }] }` | Highlights the fields named. Codes: `required`, `email`, `phone`, `tooLong`, `terms`, `invalid`. |
| `429` | "Too many submissions" message. |
| anything else, or no answer | "Something went wrong" message. Never shown as success. |

Your backend must:

- **Allow cross-origin requests (CORS)** from your site's address, answering the preflight `OPTIONS` request. The site sends no cookies.
- **Re-validate everything** and take the price from its own plan table, never from the browser.
- Use HTTPS (plain `http://` is accepted only for `localhost` while developing).

### Registration status and payment status

They are separate and never merged:

- Registration: `interest_received` → `pending_payment` → `confirmed`
- Payment: `not_started` → `pending` → `paid` / `failed`

The confirmation screen shows exactly what your backend reported, and nothing more. A `checkoutUrl` is shown as a "Continue to payment" button only if it is an `https://` address and `PAYMENTS_ENABLED` is `true`.

### Adding payments later

Create the checkout in your backend (it holds the gateway keys), return `checkoutUrl` and `paymentStatus: "pending"`, and confirm payment through the gateway's own webhook on your backend. The website only needs `PAYMENTS_ENABLED=true`.

## Arabic by default, English at `/en/`

Arabic is the default language and lives at the root of the site (`/`, `/privacy/`, `/terms/`). English lives under `/en/`. Both are plain static pages, so GitHub Pages needs nothing special. A language link in the header switches between the two, search engines get `hreflang` links and a bilingual sitemap, and the 404 page is in Arabic.

How it fits together:

- **Copy.** [`src/content/ar.ts`](src/content/ar.ts) and [`src/content/en.ts`](src/content/en.ts) have the same shape. TypeScript fails the build if a key is missing in either. `{club}`, `{fullName}` and `{singlePrice}` are filled in from the config, so prices in sentences never go stale.
- **Direction.** Each language has its own root layout ([`src/app/(ar)/layout.tsx`](src/app/(ar)/layout.tsx) and [`src/app/en/layout.tsx`](src/app/en/layout.tsx)) that sets `lang` and `dir`. Components use logical Tailwind utilities (`ms-`, `ps-`, `start-`, `text-start`), so layouts mirror by themselves.
- **Fonts.** Each font stack lists a Latin family first and an Arabic one second (Amiri for headlines, IBM Plex Sans Arabic for text, Aref Ruqaa for the handwritten touches), so a line that mixes both, like "T-Book Club" inside Arabic text, picks the right glyphs. Arabic rules in [`globals.css`](src/app/globals.css) remove letter-spacing, which breaks joined letters, and add line height.
- **Numbers.** Digits stay 0–9 in both languages so prices, phone numbers and dates match what people type. Change the locale strings in [`src/lib/format.ts`](src/lib/format.ts) to `ar-EG` if you prefer ٠١٢٣.
- **Config text.** In `events.ts`, `team.ts` and `meeting.ts`, any text can be a plain string or `{ ar: "…", en: "…" }`. If a language is missing, the Arabic text is used.
- **Share images.** `og-ar.png` for Arabic pages, `og.png` for English.

To change the default back to English, swap `defaultLocale` in [`src/i18n/config.ts`](src/i18n/config.ts) and move the route folders to match. It is a small but real change, so ask a developer.

To add a third language: add a content file, register it in `src/i18n/index.ts` and `config.ts`, and add a route folder with its own root layout next to `src/app/en`.

## Social sharing

Open Graph and Twitter metadata are built in [`src/lib/metadata.ts`](src/lib/metadata.ts). The workflow sets `NEXT_PUBLIC_SITE_URL` for you, so share links point at the real address. The share images are `public/og-ar.png` and `public/og.png` (1200×630). A sitemap and `robots.txt` are generated automatically.

## Security notes

- Never put secrets in this repository, in repository variables, or in any `NEXT_PUBLIC_*` setting. They all end up in the public site.
- The workflow's actions are pinned to exact commits. Only the publish job can write to the repository.
- The deploy runs `npm audit --audit-level=high` and fails on serious known vulnerabilities.
- The forms include a hidden honeypot field, but real protection (rate limits, validation, abuse checks) belongs on your backend.

## Future features

The structure leaves room for member accounts, renewals, digital cards, check-in, referrals, polls, galleries, multiple locations and an admin area. None of them are built. Most of them need a real backend, which is the natural next step behind the submissions URL.
