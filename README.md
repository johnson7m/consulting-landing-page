# Visible Gap public website

Static, same-domain acquisition funnel for independent staffing agencies. The
consulting site remains at `/consulting/` and the assessment stays at `/assessment`.

## Site map and ownership

The remote systems diagnostic is at `/help-desk/`; it uses the separate
`systems-help` Netlify form. The guides' `field-notes` form collects explicit
interest only; no marketing email is sent. Neither form feeds the legacy
assessment webhook. The original two-tone marketing mark is
`src/assets/no-backgroudn-logo.png` (historical file spelling).

The homepage introduces Visible Gap, the free Start Desk and priced-by-request
branch services. `/consulting/` contains the written scope and contact intake;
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

**Measurement.** The website analytics helper emits
`start_desk_cta` with placement only. No analytics destination is installed by
this change. Connect an approved privacy-conscious collector before interpreting
clicks. `inquiry_submit_attempt` records only an allowlisted form name, not
delivery or a subscription. Verify receipt in Netlify Forms and never include
assignment data or contact form contents in analytics.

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
