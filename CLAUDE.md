# CLAUDE.md

Website for Pelle's Automotive (auto repair shop). Static pages, no backend; both forms send through EmailJS from the browser. Deployed on Vercel.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`
- There is no test suite.

## Structure

- **Routes** live in `app/[lang]/`: `/`, `/services`, `/our-history`, `/appointments`, `/contact_us`.
- **Languages**: English at the root, Spanish under `/es`. `proxy.ts` rewrites root URLs to `/en` internally and sends Spanish-first visitors to `/es`. Build links with `href(lang, path)` from `lib/i18n.ts`. All UI text is in `content/copy.ts`; the types make a missing Spanish string a build error.
- **Content**: `content/services.ts`, `content/reviews.ts`, `content/history.ts`. Address, phone, hours and EmailJS IDs are in `lib/shop.ts`.
- **History page**: text marked `todo(...)` and photos without `src` render as labelled blanks. Never fill them with invented facts; they come from the family (`CONTENT-REQUEST.md`). When everything is in, set `historyReady = true` to let Google index the page.
- **Booking rules** (`lib/booking.ts`): weekdays only, at least one week out.
- **Lift scene**: `LiftScene.tsx` tracks scroll, `CarOnLift.tsx` is the drawing. The order of `services` sets the lift height.
- **Motion**: Lenis for smooth scrolling, CSS scroll-driven animations for `.rise` and `.drift`. Everything stays visible without support and is off under reduced motion.
- **Look**: lift blue, white and lift-arm yellow, Archivo in a wide cut. Tokens are in `app/globals.css`.
