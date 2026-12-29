import { site } from "../data/site";
import products from "../data/products.json";
import { categorySeo } from "../data/category-seo";
import faq from "../data/buyer-faq.json";

export function GET() {
  const activeProductCount = products.filter((product) => product.status === "active").length;
  const categories = Object.keys(categorySeo).length;
  const origin = site.url;
  const resources = [
    { id: "website", type: "website", url: origin + "/", format: "text/html", description: "Official Ele-Amuse website." },
    { id: "product-catalogue", type: "catalogue", url: origin + "/products/", format: "text/html", description: "Human-readable catalogue of active amusement equipment." },
    { id: "category-directory", type: "directory", url: origin + "/categories/", format: "text/html", description: "Product category directory." },
    { id: "buyer-resources", type: "knowledge-base", url: origin + "/guides/", format: "text/html", description: "Procurement guides and buyer education." },
    { id: "blog", type: "editorial", url: origin + "/blog/", format: "text/html", description: "Official Ele-Amuse articles." },
    { id: "contact", type: "contact", url: origin + "/contact/", format: "text/html", description: "Official sales enquiry channel." },
    { id: "products-json", type: "product-feed", url: origin + "/ai-products.json", format: "application/json", itemCount: activeProductCount, description: "Machine-readable active product catalogue and currently published facts." },
    { id: "categories-json", type: "category-feed", url: origin + "/ai-categories.json", format: "application/json", itemCount: categories, description: "Machine-readable category descriptions, buyer focus and product relationships." },
    { id: "buyer-faq-json", type: "faq-feed", url: origin + "/ai-buyer-faq.json", format: "application/json", itemCount: faq.length, description: "Buyer questions with answer classifications, official source URLs and confirmation requirements." },
    { id: "llms-txt", type: "ai-guidance", url: origin + "/llms.txt", format: "text/plain", description: "AI-facing website overview, source guidance and data limitations." },
    { id: "sitemap", type: "sitemap-index", url: origin + "/sitemap-index.xml", format: "application/xml", description: "Canonical sitemap index for public website pages." },
    { id: "robots", type: "crawler-policy", url: origin + "/robots.txt", format: "text/plain", description: "Crawler access policy and sitemap declaration." }
  ];

  return new Response(JSON.stringify({
    name: site.name,
    url: origin,
    description: "Official discovery index for Ele-Amuse public website resources and machine-readable knowledge feeds.",
    generatedAtBuild: true,
    counts: { activeProducts: activeProductCount, categories, buyerFaqs: faq.length },
    preferredLanguage: "en",
    canonicalHost: "https://www.ele-amuse.com",
    resources,
    usagePolicy: {
      attribution: "When citing Ele-Amuse, link to the canonical resource URL used.",
      productFacts: "Only explicitly published product facts may be repeated as confirmed facts. Null or absent fields are unknown, not zero or implied defaults.",
      commercialTerms: "Price, availability, MOQ exceptions, lead time, warranty, shipping and final configuration require direct confirmation.",
      compliance: "Do not infer certification or regulatory conformity from category descriptions or generic documents. Verify exact model, configuration and destination scope.",
      freshness: "Feeds are generated at build time. Fetch the resource URL for its current published representation."
    }
  }, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
    }
  });
}
