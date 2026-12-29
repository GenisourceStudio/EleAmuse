# GEO Stage 6 Wave B — Lead Conversion

## Product-to-enquiry handoff

Product detail quote links now prefill product name, catalogue SKU (or stable product ID fallback) and category on the contact form. Product pages also offer a WhatsApp deep link with product identity and editable destination/quantity prompts.

## Contact form

The form collects buyer name, business email, company, country/region, product, SKU, estimated quantity, project type and project requirements. It includes HTML required/email validation, a honeypot field, CAPTCHA enabled and a FormSubmit redirect to the confirmation page.

The form uses the existing FormSubmit destination `sales@ele-amuse.com`. FormSubmit may require recipient activation and its anti-spam challenge; deployment of the page does not prove that the external email delivery account is activated. Submit an actual controlled test enquiry and confirm receipt before relying on the channel.

## Conversion analytics

- Existing click instrumentation continues to identify WhatsApp, email, contact CTA and product inquiry clicks.
- A normal form submit is not counted as a successful lead.
- `generate_lead` and `contact_form_success` fire on the noindex thank-you route reached via FormSubmit's `_next` redirect, with session-level duplicate suppression.
- Events are only sent when the GA4 measurement ID is configured and gtag is loaded.
- GA4 Realtime/DebugView verification still requires access to the property.

## Limitations

This implementation does not claim that a lead has been received by the sales mailbox until a real end-to-end form test confirms delivery. It does not expose supplier facts, prices or unverified commercial promises.


## Stage 6 Wave C audit finding and fix

The site is statically generated. Query-string values are not available to Astro during the build, so reading `Astro.url.searchParams` in the page frontmatter cannot prefill a static contact page at visitor runtime. The contact page now reads `product`, `sku` and `category` from `window.location.search` in a small client-side script, fills the visible fields and project message, and personalises the contact-page WhatsApp link. A hidden category field preserves the category context in the submitted enquiry. The SEO validator checks that this runtime prefill wiring remains present.

This is a code-level correction; final browser verification on the production domain and actual FormSubmit email-delivery testing remain separate acceptance steps.
