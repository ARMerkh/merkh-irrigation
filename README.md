# Merkh Irrigation website (local trades template)

A fast static website for a local service business, built to turn Google Maps visitors into phone calls and service requests. This copy is set up for **Merkh Irrigation**, serving Katy, TX, and doubles as a reusable template for other local trades.

The design uses the Merkh brand colors and type (Warm White pages, Field Navy headings, Forest Green and Soft Green accents, Georgia headings with system sans-serif body text) in the "Neighborly" style: pill buttons, rounded cards with soft shadows, tinted icon badges and rounded photos. The brand package (guidelines PDF, logo SVG/PNG files, icons, share image) is kept exactly as delivered in [`brand/`](brand/), and the site serves copies of those files from `public/`.

All business details live in **one file**, [`src/config/site.ts`](src/config/site.ts). A new client means editing that file and swapping the photos. No layout changes needed.

- **Astro** (static output) + **Tailwind CSS v4**. No client framework; the only JavaScript is the service request form enhancement and Turnstile.
- **Cloudflare Workers with static assets** for hosting. Pages are plain files served from Cloudflare's CDN. A small Worker handles only `/api/*`.
- **Service request form** on `/request-service/`, posting to `/api/quote`: honeypot + Cloudflare Turnstile, then emails the lead through Cloudflare Email Sending (or Resend).
- **Local SEO** built in: unique titles and descriptions, `HomeAndConstructionBusiness` JSON-LD with services and area served, per-service pages, `sitemap-index.xml`, `robots.txt`, Open Graph tags.
- Lighthouse locally: 100 on Performance, Accessibility, and SEO on every page tested; Best Practices 100 (96 on `/request-service/` in a sandbox where Turnstile couldn't load).

---

## Contents

1. [Project layout](#project-layout)
2. [Local development](#local-development)
3. [Deploying (Workers Builds)](#deploying-workers-builds)
4. [Secrets](#secrets)
5. [Turnstile setup](#turnstile-setup)
6. [Quote form email](#quote-form-email)
7. [Onboarding a new client](#onboarding-a-new-client)
8. [Launch checklist](#launch-checklist)

---

## Project layout

```
src/config/site.ts      ← ALL business info, page copy, brand palette/fonts/logo, SEO defaults
src/assets/photos/      ← Photos, referenced by file name from site.ts
brand/                  ← Original brand package as delivered (guidelines PDF, logos, icons)
public/                 ← Copies the site serves: logo/*.webp, favicon.ico, favicon-32.png, apple-touch-icon.png, icon-512.png, og-image.png
src/pages/              ← Home; Home Irrigation and Commercial Irrigation ([audience].astro); services (+ one page each);
                          service area; about; request-service; thanks; 404; robots.txt
src/components/         ← Header, footer, mobile call bar, request form, page intro, CTA panel, cards
src/layouts/            ← Base HTML: meta tags, Open Graph, JSON-LD, brand colors
src/lib/schema.ts       ← JSON-LD builders
worker/index.ts         ← /api/quote handler (Turnstile, honeypot, email)
wrangler.jsonc          ← Worker + static assets config
scripts/launch-check.mjs← Lists leftover placeholders and TODOs
```

## Local development

Requires Node 22+.

```bash
npm install
npm run dev            # Astro dev server at http://localhost:4321 (pages only)
```

`npm run dev` is the quickest way to work on pages and copy. It doesn't run the Worker, so the request form won't submit there.

To run the whole thing the way Cloudflare will (static files + `/api/quote`):

```bash
cp .dev.vars.example .dev.vars   # Turnstile test secret for local use
npm run build
npx wrangler dev                 # http://localhost:8787
```

(`npm run preview` does the build and `wrangler dev` in one step.)

Locally, the Cloudflare Email binding is **simulated**: Wrangler prints the email to the terminal and saves the text and HTML to `.wrangler/tmp/email/`. Nothing is actually sent. To send real email while developing, add `"remote": true` to the `send_email` binding in `wrangler.jsonc` (see [Cloudflare's docs](https://developers.cloudflare.com/email-service/observability/local-development/sending/)), or put a `RESEND_API_KEY` in `.dev.vars`.

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the static site into `dist/` |
| `npm run check` | Type-checks the Astro pages and the Worker |
| `npm run launch-check` | Lists every placeholder and `TODO:` still in the site; exits 1 if any remain |
| `npm run cf-typegen` | Regenerates Worker runtime types after changing `wrangler.jsonc` |
| `npm run deploy` | Builds and deploys from your machine (Workers Builds normally does this) |

## Deploying (Workers Builds)

The site deploys automatically on every push to `main` through [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

**One-time setup:**

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository** and pick this GitHub repo.
2. Settings:
   - **Project name:** must match `"name"` in `wrangler.jsonc` (currently `merkh-irrigation`).
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
3. Save and deploy. The site comes up on a `*.workers.dev` URL.
4. Add the [secrets](#secrets) (the form won't work until `TURNSTILE_SECRET_KEY` is set).
5. Once the domain is bought and on Cloudflare: Worker → **Settings → Domains & Routes → Add → Custom domain**, add both `example.com` and `www.example.com`. Then update `business.url` in `site.ts` so canonical URLs and the sitemap use the real domain.

**Private until launch:** Cloudflare Access (Zero Trust) puts a login page in front of the `workers.dev` URL, its preview URLs and the custom domain. If you rename the Worker, add the new hostnames to the Access application, or the site goes public.

Pull requests get preview builds automatically if you turn on non-production branch builds in the same settings page.

How routing works: `wrangler.jsonc` points `assets.directory` at `./dist` and sets `run_worker_first: ["/api/*"]`. Every other request is served straight from static assets, which are free and don't count toward Worker request limits. Unknown URLs get the custom `404.html`.

## Secrets

Secrets never go in the repo. Set them per Worker:

```bash
npx wrangler secret put TURNSTILE_SECRET_KEY   # required
npx wrangler secret put RESEND_API_KEY         # only if using Resend
npx wrangler secret put HUB_INTAKE_URL         # only to send requests to the business hub app (also suggests addresses in the form)
npx wrangler secret put HUB_INTAKE_SECRET      # same value as INTAKE_SECRET on the hub
```

You can also add them in the dashboard under the Worker's **Settings → Variables and Secrets** (type: Secret).

For local development they go in `.dev.vars` (git-ignored). See `.dev.vars.example`.

Non-secret settings are `vars` in `wrangler.jsonc`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `LEAD_TO_EMAIL` | `business.email` from `site.ts` | Where service requests are delivered. Set as a secret, not in `wrangler.jsonc`. On the Workers Free plan it must be a verified Email Routing destination |
| `LEAD_FROM_EMAIL` | `quotes@<domain from business.url>` | Sender address. Must be on a domain verified with your email provider |

## Turnstile setup

[Turnstile](https://developers.cloudflare.com/turnstile/) is Cloudflare's free CAPTCHA alternative. Most visitors never see a challenge.

1. Dashboard → **Turnstile → Add widget**.
2. Hostnames: the production domain, `www.` version, and the `*.workers.dev` hostname. Widget mode: **Managed**.
3. Copy the **site key** into `integrations.turnstileSiteKey` in `src/config/site.ts` (public, safe to commit).
4. Set the **secret key**: `npx wrangler secret put TURNSTILE_SECRET_KEY`.

The repo ships with Cloudflare's [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) (always pass) so local dev works out of the box. `npm run launch-check` flags the test site key so it doesn't go live.

The form also has a hidden honeypot field (`company_website`). Submissions that fill it get a fake "thanks" and are dropped.

## Quote form email

The Worker picks the provider automatically:

- If `RESEND_API_KEY` is set, it uses **Resend**.
- Otherwise it uses the **Cloudflare Email Sending** binding (`EMAIL`).

The email includes every field, a tap-to-call button, and sets Reply-To to the customer's email (when given) so the owner can just hit Reply.

### Option A: Cloudflare Email Sending (default)

Needs the **Workers Paid plan** ($5/month) and the domain on Cloudflare. TODO: confirm current plan requirements, since Email Sending is in beta.

1. Onboard the sending domain: `npx wrangler email sending enable example.com` (or dashboard → **Email Service → Email Sending**). Cloudflare adds the SPF/DKIM DNS records.
2. Set `LEAD_FROM_EMAIL` in `wrangler.jsonc` to an address on that domain, e.g. `quotes@example.com`, or leave it empty to use `quotes@<your domain>`.
3. The `send_email` binding is already in `wrangler.jsonc`. Deploy.

### Option B: Resend (free tier, works on the Workers Free plan)

1. Create a [Resend](https://resend.com) account and verify the domain (add the DNS records it gives you).
2. Create an API key and run `npx wrangler secret put RESEND_API_KEY`.
3. Set `LEAD_FROM_EMAIL` to an address on the verified domain.
4. On the Workers Free plan, delete the `send_email` block from `wrangler.jsonc` so the deploy doesn't need Email Sending.

### Receiving mail at the business address

Sending and receiving are separate. For the owner to receive mail at `info@example.com`, set up [Cloudflare Email Routing](https://developers.cloudflare.com/email-service/) to forward it to their personal inbox, or use Google Workspace or similar. Make sure `LEAD_TO_EMAIL` (or `business.email`) points to an inbox someone actually reads.

### Testing the endpoint

```bash
curl -X POST http://localhost:8787/api/quote \
  -H "Accept: application/json" \
  --form-string name="Test Person" --form-string phone="2815550111" \
  --form-string city="Katy" --form-string service="Sprinkler Repair" \
  --form-string cf-turnstile-response="XXXX.DUMMY.TOKEN.XXXX"
```

With the test secret in `.dev.vars`, Turnstile accepts the dummy token and the simulated email shows up in the terminal. Without `Accept: application/json` the endpoint answers with a 303 redirect to `/thanks/`, which is what happens when a visitor has JavaScript turned off.

## Onboarding a new client

1. **Copy the repo** (GitHub "Use this template", or clone and push to a new repo).
2. **Edit `src/config/site.ts`.** Top to bottom:
   - `business`: name, owner, phone (both formats), email, the service and billing emails shown in the footer, domain, license numbers, Google Business Profile links, address (leave `street` empty for a service-area business).
   - `serviceArea`: cities and a one-line neighborhood note for each.
   - `services`: add, remove, or rewrite. Each one gets a card and its own page at `/services/<slug>/` automatically.
   - `audiences`: the Home Irrigation and Commercial Irrigation pages (problems, approach, featured services). Add or remove customer types here.
   - `home`, `about`, `request`, `cta`: hero, problem list, steps, owner story, form intro, and the main button label.
   - `brand`: logo paths and header widths, palette (`navy`, `green`, `white`, `soft` plus derived shades), and fonts. Keep text-on-color contrast at 4.5:1 or better.
   - `seo`: title suffix (include the main city), default description.
   - `integrations`: Turnstile site key, optional Web Analytics token.
3. **Swap photos** in `src/assets/photos/`. Keep the same file names, or change the `image` fields in `site.ts`. The guidelines call for close-ups of sprinklers, valves, controllers, and hands-on service; real site or crew photos when available. Aim for at least 1200px wide. Astro resizes them and serves AVIF/WebP automatically. Update the `imageAlt` text to describe the new photo.
4. **Replace brand assets.** Put the client's package in `brand/`, then put web-sized logo files in `public/logo/` (update `brand.logo` in `site.ts` if the names or proportions differ), and replace `public/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` (180×180), `icon-512.png`, and `og-image.png` (1200×630, shown when the link is shared). Set `brand.colors` and `brand.fonts` from the client's guidelines.
5. **Change the Worker name** in `wrangler.jsonc` (`"name"`).
6. **Run `npm run launch-check`** and fix everything it lists.
7. `npm run build`, then set up deployment and secrets as above.

The trade itself is just copy. For a different trade (plumbing, fencing, pressure washing), rewrite the services and copy in `site.ts`, change `seo.schemaType` if a more specific [schema.org type](https://schema.org/HomeAndConstructionBusiness) fits (e.g. `Plumber`, `HVACBusiness`), and update the one irrigation-specific section on `src/pages/service-area.astro` (the watering-rules block).

## Launch checklist

- [ ] `npm run launch-check` passes (no placeholders, no `TODO:`, real photos)
- [ ] Every `TODO:` claim confirmed with the owner or removed
- [ ] License number verified on the TCEQ site
- [ ] Real Turnstile keys in place; test form submission received in the owner's inbox
- [ ] Custom domain attached; `business.url` updated
- [ ] Phone number matches the Google Business Profile exactly (name, address, phone consistency matters for Maps ranking)
- [ ] Website link added to the Google Business Profile
- [ ] Site added to [Google Search Console](https://search.google.com/search-console) and `sitemap-index.xml` submitted
- [ ] Optional: Cloudflare Web Analytics token added (no cookies, no consent banner needed)
