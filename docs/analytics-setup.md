# Ele-Amuse Analytics & Search Console Setup

This project supports GA4 event tracking and Google Search Console HTML-tag verification through public build-time environment variables.

## Environment variables

| Variable | Value | Purpose |
|---|---|---|
| `PUBLIC_GA_MEASUREMENT_ID` | GA4 web stream ID, e.g. `G-XXXXXXXXXX` | Enables Google Analytics 4 and inquiry events |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | The `content` value from Google's HTML verification meta tag | Adds the Search Console verification tag |

Copy `.env.example` for local setup. Do not commit real production values. Add the values in Vercel Project Settings → Environment Variables, scoped to Production and Preview, then redeploy.

These are public values, not secrets: they are included in the rendered page source.

## Google Analytics 4

1. Create or open the GA4 property.
2. Create a Web data stream for `https://www.ele-amuse.com`.
3. Copy the Measurement ID beginning with `G-`.
4. Set `PUBLIC_GA_MEASUREMENT_ID` in Vercel Production and Preview.
5. Redeploy and use GA4 Realtime / DebugView to verify incoming events.

The site emits these events when GA4 is configured:

| Event | Trigger | Meaning |
|---|---|---|
| `contact_cta_click` | A link to the contact page | Visitor opened the inquiry page |
| `product_inquiry_click` | A contact link carrying a product query | Visitor requested information about a specific product |
| `whatsapp_click` | Floating WhatsApp support link | Visitor opened WhatsApp |
| `email_click` | A `mailto:` link | Visitor opened an email client |
| `contact_form_submit` | Valid contact form submission event | Form submission was attempted |

`contact_form_submit` records the browser's form-submit event; it does not independently prove that FormSubmit delivered the email or that sales accepted the inquiry. Verify delivery before treating it as a qualified lead conversion. WhatsApp clicks are also contact intent, not a confirmed conversation.

### Consent and privacy

The current integration does not include a consent-management platform. Before enabling GA4 for visitors in the EEA, UK or other consent-regulated markets, configure a compliant cookie-consent experience / Consent Mode with a clear reject option. Do not enable the measurement ID until the site's consent approach and privacy notice have been reviewed.

## Google Search Console

Preferred method while domain routing is being resolved:

1. Add a **Domain property** for `ele-amuse.com` in Search Console.
2. Copy Google's DNS TXT verification record.
3. Add the TXT record at the domain's DNS provider. Do not replace existing records.
4. Complete verification in Search Console.
5. Submit `https://www.ele-amuse.com/sitemap-index.xml`.

Alternative HTML-tag method:

1. Add a URL-prefix property for `https://www.ele-amuse.com`.
2. Copy only the value inside Google's verification tag's `content` attribute.
3. Set that value as `PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Production.
4. Redeploy, then confirm the tag appears in the live page source before clicking Verify.

## Important deployment prerequisite

The current Vercel project deployment is healthy, but the production content served at `www.ele-amuse.com` has not yet been confirmed to come from this project. Resolve the domain-to-project binding before relying on the live sitemap, HTML-tag verification or SEO changes on the public domain. DNS TXT verification can be completed independently of that binding.
