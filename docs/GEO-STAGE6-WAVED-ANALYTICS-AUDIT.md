# GEO Stage 6 Wave D — Conversion Analytics and Mobile Contact Audit

## Scope

This wave audits the production contact funnel and the source-level analytics implementation. It does not submit a live lead, change the FormSubmit recipient, or claim that a sales email was delivered.

## Finding: duplicate confirmed-lead events

The shared `BaseLayout.astro` emitted `generate_lead` whenever the current path was `/contact/thank-you/`. The dedicated `src/pages/contact/thank-you.astro` also emitted both `generate_lead` and `contact_form_success`, with session-level duplicate suppression. A successful redirect could therefore send two `generate_lead` events in the same page view.

### Resolution

- Removed confirmed-lead events from the shared layout.
- Kept both conversion events on the dedicated thank-you route, which is reached through the configured FormSubmit `_next` redirect.
- Extended `validate:seo` to fail if confirmed-lead events are reintroduced into the shared layout and to require the thank-you route's session-level duplicate guard.

The thank-you route is the single source of truth for a confirmed form conversion. Click events remain in the shared layout.

## Contact funnel implementation audit

- Product detail quote links carry product name, SKU and category.
- Contact-page runtime script reads those query parameters and fills the visible fields, hidden category context, project message and contextual WhatsApp link.
- The form requires name, business email and project requirements; it includes company, country, product, SKU, quantity, project type and timeline fields.
- FormSubmit CAPTCHA and honeypot are enabled; the configured recipient remains `sales@ele-amuse.com`.
- The thank-you redirect is `https://www.ele-amuse.com/contact/thank-you/`.

## Mobile layout review

The contact layout switches to a single column at tablet widths. At narrow mobile widths the form padding is reduced, fields remain full width, and the contact form retains native select controls and a full-width message field. This source-level responsive review is not a substitute for a real-device visual and interaction test.

## Validation

Local build and validators passed after the analytics correction:

- `validate:data`
- `validate:ai-knowledge`
- `audit:product-facts`
- `build` — 243 static pages
- `validate:seo` — 168 products, 15 articles, 51 categories; no broken internal links; sitemap coverage complete.

The SEO validator reported three existing non-blocking homepage image-alt warnings. They are unrelated to the analytics change and should be reviewed separately rather than silently treated as fixed.

## External acceptance still required

1. Submit a clearly labelled test enquiry and confirm receipt at `sales@ele-amuse.com`; do not infer delivery from a successful redirect.
2. Confirm the FormSubmit recipient activation/CAPTCHA flow with the mailbox owner.
3. Use GA4 Realtime/DebugView with property access to verify click events and exactly one each of `generate_lead` and `contact_form_success` after a controlled successful submission.
4. Perform real browser/device checks at common mobile widths, including keyboard, validation, CAPTCHA, form submission and WhatsApp handoff.

A Vercel Analytics pageview query returned zero contact-page views for the queried window; this is only the result of that analytics query and is not evidence that the page received no visitors.
