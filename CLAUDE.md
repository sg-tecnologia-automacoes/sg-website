# SG Tecnologia e Automações: website

Institutional site of SG Tecnologia e Automações (London; founders Josh and Gustavo). Product truth lives in `PRODUCT.md`, visual system in `DESIGN.md`, the home page's direction contract in `.impeccable/surfaces/`.

## Commands

- `npm run dev`: dev server on :4321 (`.claude/launch.json` → "site")
- `npm run check`: Astro type check (must be 0 errors)
- `npm run build`: static build into `dist/`
- `npx astro preview --port 4322`: serve the build (the dev toolbar is absent here, use it for screenshots)

## Structure

- `src/i18n/copy.ts`: every visible string, in en (en-GB, default at `/`), pt, fr, de (`/pt/` etc.). Add copy to all four or none. `CONTACT_EMAIL` is the company inbox (sgtechnologyautomation@gmail.com).
- `src/components/Home.astro`: page structure plus per-scene overlay data (stream canvases, glows, particles, drones, birds), all positioned in % of the illustration so they stay locked to it.
- `src/scripts/descent.ts`: motion (eased scroll on a fixed `#scroller`, canvas light streaks, particles, drones fleeing the cursor, birds, reveals). With `prefers-reduced-motion` the page falls back to normal scrolling and one still frame.
- `src/styles/site.css`: all styles; brand tokens at the top.
- `public/art/`: scene, seam and sprite rasters. Their generation prompts (provenance sidecars) live in `art-provenance/`, kept out of `public/` so they are not published. Sources are in the Google Flow project of 30 Nov 2026; `art-src/` keeps the 2K downloads locally (not committed).

## "Start a project" onboarding

- Every `[data-start]` link opens `src/components/StartProject.astro` (dialog, 4 steps + sent/fallback states); behaviour in `src/scripts/onboarding.ts`, styles in `src/styles/onboarding.css`, copy in `src/i18n/start.ts`, validation and the request text in `src/lib/start-form.ts` (tested: `npm test`).
- No prices, budget ranges or promised reply times anywhere in it (Josh: leads first, value is discussed by email).
- Delivery: EmailJS (same service Josh uses on batimove.ch). Keys in `.env.local` (see `.env.example`); restrict the public key to the site's domains in the EmailJS dashboard. The template receives `name, email, reply_to, company, whatsapp, services, exists, when, description, language, page, message` (`message` is the whole request as plain text) and should deliver to sgtechnologyautomation@gmail.com.
- EmailJS setup (30 Nov 2026): service "SG Website (Gmail)" `service_4j2ht2l` sending as sgtechnologyautomation@gmail.com; template "SG · New project request" `template_3z7zf8n` (to the company, Reply-To = visitor) with the linked auto-reply "SG · Request received (auto-reply)" `template_2au3fmg` (to the visitor, texts arrive translated as `client_*` params). Both have "Do not save private data" on. Template HTML sources live in `emails/`; edit there and paste into the EmailJS code editor. On deploy, set the three `PUBLIC_EMAILJS_*` variables in Vercel too, and add the site's domain under EmailJS → Account → Security.
- Without keys, or if EmailJS fails, the visitor gets a button that opens their mail app with the full request addressed to the company inbox, so no lead is lost.
- Anti-spam: hidden `website` field and a 4-second minimum; bots see the success screen and nothing is sent. The draft lives only in the visitor's localStorage and is deleted after sending.

## Rules

- Never invent clients, metrics, testimonials or prices (see PRODUCT.md, Evidence on Hand).
- Copy sits on the calm side of each painting; if a scene changes, re-check text contrast at 1280 and 1440 wide.
- Visual changes need a screenshot of the running site (desktop 1440 and a phone) before they count as done.
