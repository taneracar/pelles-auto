# CLAUDE.md

Website for Pelle's Automotive (auto repair shop). Static pages, no backend; both forms send through EmailJS from the browser. Deployed on Vercel.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`
- There is no test suite.

## Structure

- **Routes** live in `app/[lang]/`: `/`, `/services`, `/our-history`, `/appointments`, `/contact_us`.
- **Languages**: English at the root, Spanish under `/es`. `proxy.ts` rewrites root URLs to `/en` internally and sends Spanish-first visitors to `/es`. Build links with `href(lang, path)` from `lib/i18n.ts`. All UI text is in `content/copy.ts`; the types make a missing Spanish string a build error.
- **Content**: `content/services.ts`, `content/reviews.ts` (the SureCritic score there is updated by hand), `content/history.ts`. Address, phone, hours and EmailJS IDs are in `lib/shop.ts`.
- **History page**: text marked `todo(...)` and photos without `src` render as labelled blanks. Never fill them with invented facts; they come from the family (`CONTENT-REQUEST.md`). When everything is in, set `historyReady = true` to let Google index the page.
- **Booking rules** (`lib/booking.ts`): weekdays only, at least one week out.
- **Lift scene**: `CarOnLift.tsx` is the drawing (one group per service, lit by `active`), `LiftScene.tsx` moves it with the scroll on the home page, `CloseUp.tsx` zooms in on one system on the services page.
- **Motion**: GSAP (ScrollTrigger, SplitText) driven by data attributes; see the list at the top of `components/Motion.tsx`. Lenis does the smooth scrolling. `template.tsx` plays the shop-door transition between pages. Everything is off under reduced motion and nothing stays hidden if the script fails.
- **Logo**: `components/Logo.tsx`, redrawn as vectors. Files for other uses are `public/logo.svg` (white) and `public/logo-blue.svg`.
- **Look**: navy and gold from the previous website, plus white, Archivo in a wide cut. Tokens are in `app/globals.css`.
