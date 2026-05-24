# Visible Gap Consulting Website

Conversion-focused website for Visible Gap, an operational bottleneck assessment
and systems execution partner.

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
the backend-only event function at `netlify/functions/submission-created.mjs`.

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
