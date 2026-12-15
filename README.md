# Future Tech 3PL
Premium Next.js App Router marketing site and validated inquiry workflow.

## Local development
```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```
Node 22 recommended. TypeScript, Tailwind CSS, self-hosted fonts, Next Image, reusable components and licensed real stock photography.

## Launch configuration
- Configure public production `SITE_URL` after domain confirmation. Preview environments deliberately remain noindex.
- `lib/brand.ts` contains the proposed Calgary virtual office address and centralized brand fields. Verify the address with Astra before representing it as established. It is not a warehouse.
- Set optional `BUSINESS_EMAIL` and `BUSINESS_PHONE` only after verification.
- Inquiry delivery requires `RESEND_API_KEY`, `INQUIRY_FROM` (verified sending identity), `INQUIRY_TO` (confirmed business recipient). Copy .env.example to .env.local for development. Never expose secrets. If any delivery variable is absent, the forms are clearly disabled and the API returns HTTP 503 for a valid inquiry. No data is silently discarded or represented as delivered.
- Before activating email delivery, finalize privacy notice, review regulatory requirements and configure an edge rate limit / abuse protection for POST /api/inquiry. The API applies validation, honeypot, request origin/size checking and a provider timeout. No inquiry data is stored by the app. No live email test can be run without confirmed email configuration.
- Confirm all operational capabilities, coverage, carriers, handling conditions, service levels and integrations before public launch; the current content uses inquiry/scoping language.
- All 29 photo assets are real, licensed Pexels photographs. See PHOTO-CREDITS.md for source links and dimensions. They do not depict confirmed Future Tech 3PL facilities or staff. No photograph is reused in a rendered page section.
- Testimonials intentionally omit fabricated customer statements and metrics.

## Business model research
Service structure was informed by these public examples, with original copy and no borrowed company claims:
- ShipBob: https://www.shipbob.com/pricing/?locale=en-US (receiving, warehousing, fulfillment)
- Ryder: https://www.ryder.com/en-us/insights/brochures/logistics/port-to-door-solutions (warehouse, transport, cross-border, distribution)
- GEODIS: https://geodis.com/sg-en/newsroom/geodis-completes-acquisition-need-it-now-delivers (omnichannel, contract logistics and last mile)

## QA
`npm test` verifies inquiry validation and simulated email provider delivery.
