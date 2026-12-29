import products from "../data/products.json";
import { categorySeo } from "../data/category-seo";
import { site } from "../data/site";

export function GET() {
  const activeProducts = products as Array<Record<string, any>>;
  const categories = Object.entries(categorySeo).map(([slug, content]) => {
    const categoryProducts = activeProducts
      .filter((product) => product.status === "active" && product.category === slug)
      .map((product) => ({
        name: product.name,
        sku: product.sku || null,
        url: new URL(`/products/${product.slug}/`, site.url).toString(),
        description: product.shortDesc || null,
        image: product.image ? new URL(product.image, site.url).toString() : null,
      }));
    return {
      slug,
      name: content.keyword,
      url: new URL(`/categories/${slug}/`, site.url).toString(),
      description: content.intro,
      typicalBuyers: content.buyerFocus,
      purchasingFactors: content.factors.split(",").map((item) => item.trim()).filter(Boolean),
      activeProductCount: categoryProducts.length,
      products: categoryProducts,
    };
  }).sort((a, b) => a.slug.localeCompare(b.slug));

  return new Response(JSON.stringify({
    name: site.name,
    url: site.url,
    description: "Category knowledge index linking commercial amusement equipment categories, buyer use cases, purchasing considerations and active catalogue products.",
    categoryCount: categories.length,
    categories,
    dataPolicy: "Category guidance describes typical buyer considerations, not guaranteed product capabilities. Verify model-specific facts and configuration with Ele-Amuse.",
  }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
