import products from "../data/products.json";
import { site } from "../data/site";

export function GET() {
  const activeProducts = products
    .filter((product) => product.status === "active")
    .map((product) => ({
      name: product.name,
      sku: product.sku || null,
      slug: product.slug,
      url: new URL(`/products/${product.slug}/`, site.url).toString(),
      category: product.category,
      categoryUrl: new URL(`/categories/${product.category}/`, site.url).toString(),
      description: product.shortDesc || null,
      image: product.image ? new URL(product.image, site.assetBaseUrl).toString() : null,
      images: (product.images || []).map((image) => new URL(image, site.assetBaseUrl).toString()),
      minimumOrderQuantity: product.moq ?? null,
      power: product.power ?? null,
      operation: product.operation ?? null,
      dimensions: product.dimensions ?? null,
      weight: product.weight ?? null,
      shipping: product.shipping ?? null,
      compliance: product.compliance ?? null,
      factSources: product.factSources ?? [],
    }));

  return new Response(JSON.stringify({
    name: site.name,
    url: site.url,
    description: "Official machine-readable catalogue of commercial arcade and amusement equipment listed by Ele-Amuse.",
    generatedAtBuild: true,
    productCount: activeProducts.length,
    products: activeProducts,
    dataPolicy: "Only catalogue facts supplied by Ele-Amuse are included. Null or absent fields mean the information is not published; confirm specifications, configuration, price, availability, shipping and compliance directly with Ele-Amuse.",
  }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export function getStaticPaths() {
  return [];
}
