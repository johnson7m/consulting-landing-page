# Visible Gap public website

Static, same-domain acquisition funnel for independent staffing agencies. The
consulting site remains at `/consulting/` and the assessment stays at `/assessment`.

## Site map and ownership

The homepage introduces Visible Gap, the free Start Desk and priced-by-request
branch services. `/consulting/` contains the written scope and contact intake;
`/guides/` links to first-day handoff and timesheet closeout playbooks.
`/assessment` scores eight answers in the browser before offering an optional
Netlify review request. Both success pages are non-indexed. Public pages share
static header/footer partials in `src/site/` injected by Vite at build time.
The assessment is the only React entry; edit its questions/scoring only with
explicit approval. `public/worked-shift.webp` is a screenshot of fictional
data in the packaged app. The app itself is independent of the marketing shell.

## Start Desk

The product homepage and field guide are readable without JavaScript.
`/start-desk/#my-desk` opens the device-local free desk, `#worked-shift` an
editable example, and `#closeout` the fictional week. Do not upload payroll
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
   or use its Git branch Deploy Preview. Verify the guide, desk deep links,
   legacy consulting/assessment routes and browser-local CSV workflow there.
2. Enable Netlify form detection and redeploy. Confirm `branch-interest`
   appears under Forms, submit one designated test on the preview, verify
   receipt and the success page. Assign an inbox monitored by a person or check
   the dashboard each business day. Local Vite intentionally does not submit.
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

**First traffic experiment (two weeks).** Publish the timesheet closeout
checklist and submit `/sitemap.xml` in Search Console. Send the guide to ten
branch managers you know, individually, with a question about the required
time source; ask a staffing association newsletter editor to share the worked
example. Use different campaign-tagged entry URLs for each channel. No scraping
or automated outreach. In week two, publish a first-day handoff guide based on
the questions that actually came back. Do not buy traffic just to grow visits.

**Measure before scaling.** The existing website analytics helper emits
`start_desk_cta` with placement only. No analytics destination is installed by
this change. Connect an approved privacy-conscious collector before interpreting
clicks. Track guide visits, desk opens, verified setup requests (Forms) and paid
orders (Stripe) separately. A CTA click is not activation: ask the first five
testers whether they entered a start and returned for a second shift. Continue
only when at least two branches return and one requests setup or a shared desk;
these are experiment thresholds, not existing customer results.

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
