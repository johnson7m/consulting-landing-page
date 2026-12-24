# Visible Gap public website

AI systems integration, automation, verification and operator training. The homepage
shows one fictional roster discrepancy; staffing is an example, not a limit on the offer.
`/ai-services/` explains implementation, checks, repair and independent handoff.
Both contact actions open `/help-desk/#ai-review` and select AI workflow review in the
existing `systems-help` form. No new form, model call, payment or agent credential.
The branch setup page remains at `/consulting/` and the assessment at `/assessment`.

The workflow form keeps the Netlify name `systems-help` and original email, agency, issue and summary
keys. It now asks for tools, frequency and optional timing. Keep the form names, fields and select
values coordinated with the private intake reader. The same generic receipt page serves this form,
`contact` and `branch-interest`. A receipt view or analytics event is not a verified submission.
No private CRM client, privileged token, scheduling or production forwarding change is needed here.
Do not delete and recreate forms during a release. Recheck registration and IDs before enabling any importer.

## Local verification examples

The `/#roster` example is generated from `src/site/roster.js` at build time by
`src/site/render-roster.js`. The markup remains readable with scripts off.
`src/site/roster-demo.js` reruns the same comparison locally on correction and
reset. Keep fixture values synthetic, not derived from inputs or URLs. No telemetry,
storage, uploads or network requests on these actions. Reconcile is a working name.
The public page uses locally bundled DM Sans and Fraunces with license files
emitted in `dist/fonts/`; the social card is a 1200 x 630 capture of the opening.

`/products/reconcile/` runs on fictional inputs only. The UI and local command use the
same [exact comparison logic](apps/reconcile/src/compare.ts). [Tool contract and boundaries](apps/reconcile/README.md).
No HTTP or MCP server is deployed. Keep real-file processing out of the marketing build.

Use Node 24, `npm ci`, then `npm run dev`. Before a PR run `npm test`, `npm run check:reconcile`,
`npm run lint`, `npm run build`, and `npm run test:browser` (first install Chromium with
`npx playwright install chromium`). Browser tests use loopback port 5192 and block form POSTs.
Review Netlify Deploy Previews before merging; the assessment forwarder and customer desk are not part
of the Reconcile release. Restore a known-good complete Netlify deployment if journeys regress.

## Site map and ownership

The remote systems diagnostic is at `/help-desk/`; it uses the separate
`systems-help` Netlify form. The guides' `field-notes` form collects explicit
interest only; no marketing email is sent. Neither form feeds the legacy
assessment webhook. The original two-tone marketing mark is
`src/assets/no-backgroudn-logo.png` (historical file spelling).

Start Desk links distributed before the redesign still resolve through `src/product-site.js`:

| Legacy homepage link | Current destination |
| --- | --- |
| `/#products` | `/products/start-desk/` (Products also links to the matching example) |
| `/#workflow`, `/#pricing` | Same fragment on `/products/start-desk/` |
| `/#contact` | `/products/start-desk/#contact`, same `branch-interest` form |
| `/#recruiter-pilot`, `/#shared-pilot` | Same fragment on the product page, selecting the corresponding interest |

The header and footer link to the product and its plans without needing a redirect.
Verify all five forms on a future Netlify preview before accepting a release.
`/consulting/` contains the written scope and contact intake;
`/guides/` links to first-day handoff and timesheet closeout playbooks.
`/assessment` scores eight answers in the browser before offering an optional
Netlify review request. The three confirmation pages are non-indexed. Public pages share
static header/footer partials in `src/site/` injected by Vite at build time.
The assessment is the only React entry; edit its questions/scoring only with
explicit approval. `public/worked-shift.webp` is a screenshot of fictional
data in the packaged app. The app itself is independent of the marketing shell.

## Start Desk

The product homepage and field guide are readable without JavaScript.
`/start-desk/#my-desk` opens the device-local free desk, `#tour` the interactive
practice handoff, `#worked-shift` an editable example, and `#closeout` the
fictional week. CSV import adds new assignment references only. Existing
references are skipped, not merged. Do not upload payroll
data. No internal login, CRM, Supabase or Render service is required.

The checked-in `public/start-desk/` is a generated customer-only release
artifact, not a second app source. To update it, run `npm run build:start-desk`
in visible-gap-workspace, then replace only `public/start-desk/` with
`dist/start-desk-public/start-desk/` from that build. Review the entry and its
hashed assets together; do not copy the internal workspace build or environment.
The public site builds independently in Netlify with `npm ci && npm run build`;
publish `dist`. No workspace source checkout is required on Netlify.

## Launch and sales

1. Publish a **draft deploy** of the built `dist/` to the existing Netlify site
   or use a pull-request Deploy Preview. The Netlify `deploy-preview` and
   `branch-deploy` build contexts set a noindex header and disable checkout.
   A preview URL is not access control. Use fictional data only and exclude
   production forwarding credentials from previews. Verify the guide, desk deep links,
   legacy consulting/assessment routes and browser-local CSV workflow there.
2. Enable Netlify form detection and redeploy. Confirm `branch-interest`,
   `contact`, `systems-help`, `field-notes` and `assessment` are registered.
   Configure notifications in Netlify, test a fictional `contact` inquiry
   and verify the success page, dashboard receipt, inbox delivery and a reply.
   Local Vite intentionally does not submit.
   See [Netlify form setup](https://docs.netlify.com/manage/forms/setup/).
3. Optional, **one-time service only**: configure a Stripe Payment Link for the
   scoped branch setup deliverables. Put the price, delivery time, terms,
   cancellation/refund policy, and monitored contact on the hosted checkout.
   Collect billing email only there. Test purchase, receipt, asynchronous
   intake (column names only), delivery and refund before setting
   `VITE_BRANCH_SETUP_CHECKOUT_URL` to the approved HTTPS buy.stripe.com URL
   and rebuilding. Without it the CTA requests pricing. No paid entitlement,
   recurring plan, shared storage, worker account or automatic fulfillment is implied.
4. Verify on the real domain after promotion. Keep the previous Netlify deploy
   available for rollback. Do not submit real worker records during QA.

## Optional analytics

GA4 stream `G-LW4TY75CYD` is public configuration, not a credential.
`public/site-analytics.js` loads the Google tag only on `https://visiblegap.com`
on known routes after browser opt-in. No tags on Netlify previews or localhost.
The marketing footer and privacy page let visitors change their preference.
Direct Start Desk visits without a previous opt-in remain untracked.
Revocation disables collection and expires the stream cookies without clearing
the local desk. An opt-in sample does not represent all visitors.

| Signal | Interpretation |
| --- | --- |
| `page_view` | One page view on activation per document. Canonical path only, no query or hash. Only selected referrer domains are retained. |
| `start_desk_cta` | Marketing link click with an approved `placement`, including branch setup, help desk and pilot links. |
| `service_cta` | Allowlisted review, example or scope navigation only. Never comparison data, model activity or a confirmed lead. |
| `start_desk_open`, `desk_plans_viewed` | Public desk loaded or Plans opened. Not evidence of a shift worked. |
| `tour_started`, `tour_completed` | Tour opened, then finished via Finish tour or Add my first start. Early exit does not count as completion. |
| `assessment_started`, `assessment_completed` | First answer and first result only. No answers, grades or scores. |
| `inquiry_submit_attempt` | Submit attempt with `inquiry_type`: branch-interest, contact, systems-help, assessment or field-notes. |
| `inquiry_confirmation_viewed`, `assessment_thank_you_viewed`, `field_notes_confirmation_viewed` | Receipt page views. Reloads and direct visits can count. Not confirmed leads, consent to marketing or sales. |

Keep GA4 Enhanced measurement and automatic user-provided data collection off.
Do not add a second tag or forward arbitrary fields, URLs, files or DOM text.
For placement and inquiry breakdowns register `placement` and `inquiry_type`
as event-scoped custom dimensions in GA4. Netlify Forms remains authoritative
for actual inquiries. Do not mark attempts or receipt views as purchases.

Run `npm test`, `npm run lint` and `npm run build`. On preview test both
choices, including changing the choice on /privacy/, with no Google requests.
After an approved production deploy, use a clean browser profile to verify no
tag before consent. Allow analytics, open the practice handoff, finish the tour
and check GA4 Realtime for the page and tour events. Decline in preferences,
reload and check the Network panel for no further Analytics requests.
Never use real worker data for tests.

## Tech Stack

- React
- Vite
- CSS
- Netlify

## Development

```bash
npm install
npm run dev
```

## Netlify Assessment Forwarding

The `assessment` Netlify form is forwarded to the Spot the Gap Outreach Engine by
the backend-only event function at `netlify/functions/submission-created.js`.

Required Netlify environment variables:

```bash
SPOT_GAP_ENGINE_WEBHOOK_URL=https://<engine-domain>/webhooks/netlify/spot-the-gap
SPOT_GAP_ENGINE_WEBHOOK_SECRET=<shared-webhook-secret>
```

The function runs after Netlify verifies a form submission, filters to the
`assessment` form, adds the shared secret header, and forwards the original
payload. Do not also configure a direct outgoing webhook for the `assessment`
form while this function is deployed. It does not change the public assessment
UX.
