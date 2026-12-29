import faq from "../data/buyer-faq.json";
import { site } from "../data/site";

export function GET() {
  return new Response(JSON.stringify({
    name: site.name,
    url: site.url,
    description: "Buyer FAQ knowledge base for commercial arcade and amusement equipment procurement.",
    faqCount: faq.length,
    items: faq,
    answerPolicy: {
      publishedGuidance: "Summarizes published Ele-Amuse buyer guidance.",
      generalBuyingGuidance: "General procurement education, not a product-specific commercial commitment.",
      confirmationRequired: "Must be confirmed in writing for the exact model, configuration, order and destination.",
      sourcePolicy: "Each answer links to relevant official Ele-Amuse pages. Missing facts are not inferred."
    }
  }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
