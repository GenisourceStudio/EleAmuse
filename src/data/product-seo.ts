type ProductSeoInput = {
  name: string;
  slug: string;
  category: string;
  shortDesc?: string;
  sku?: string;
  mpn?: string;
  model?: string;
  brand?: string;
  manufacturer?: string;
  moq?: number;
  dimensions?: { length?: number; width?: number; height?: number; unit?: string };
  weight?: { value?: number; unit?: string };
  image?: string;
  images?: string[];
  operation?: { players?: number };
  power?: { voltage?: string; watts?: number };
  specs?: Array<{ label: string; value: string }>;
};

function trimAtWord(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  const shortened = value.slice(0, maxLength + 1);
  const boundary = shortened.lastIndexOf(" ");
  return shortened.slice(0, boundary > 0 ? boundary : maxLength).replace(/[ ,;:.—-]+$/, "");
}

export function buildProductSeo(product: ProductSeoInput, categoryLabel: string) {
  const nameSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const variantSuffix = product.slug.startsWith(`${nameSlug}-`) ? " (Model 2)" : "";
  const title = `${product.name}${variantSuffix} | ${categoryLabel} for Sale | Ele-Amuse`;
  const sourceDescription = (product.shortDesc || "")
    .replace(/[.…]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const description = trimAtWord(
    `Explore ${product.name} for commercial ${categoryLabel.toLowerCase()} venues. ${sourceDescription} Request a wholesale quote from Ele-Amuse.`,
    158,
  );
  return { title, description };
}

export function buildProductSchema(
  product: ProductSeoInput,
  categoryLabel: string,
  asset: (path: string) => string,
  siteUrl: string,
) {
  const additionalProperty: Array<{ "@type": string; name: string; value: string | number }> = [];
  if (product.moq) additionalProperty.push({ "@type": "PropertyValue", name: "Minimum order quantity", value: product.moq });
  if (product.operation?.players) additionalProperty.push({ "@type": "PropertyValue", name: "Player capacity", value: product.operation.players });
  if (product.power?.voltage) additionalProperty.push({ "@type": "PropertyValue", name: "Voltage", value: product.power.voltage });
  if (product.power?.watts) additionalProperty.push({ "@type": "PropertyValue", name: "Power", value: `${product.power.watts} W` });
  for (const spec of product.specs || []) {
    if (spec.label && spec.value) additionalProperty.push({ "@type": "PropertyValue", name: spec.label, value: spec.value });
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDesc || product.name,
    image: [...new Set([product.image, ...(product.images || [])].filter((path): path is string => Boolean(path)))].map((path) => new URL(asset(path), siteUrl).toString()),
    sku: product.sku || undefined,
    mpn: product.mpn || undefined,
    model: product.model || undefined,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    manufacturer: product.manufacturer ? { "@type": "Organization", name: product.manufacturer } : undefined,
    width: product.dimensions?.width && product.dimensions?.unit ? { "@type": "QuantitativeValue", value: product.dimensions.width, unitText: product.dimensions.unit } : undefined,
    height: product.dimensions?.height && product.dimensions?.unit ? { "@type": "QuantitativeValue", value: product.dimensions.height, unitText: product.dimensions.unit } : undefined,
    depth: product.dimensions?.length && product.dimensions?.unit ? { "@type": "QuantitativeValue", value: product.dimensions.length, unitText: product.dimensions.unit } : undefined,
    weight: product.weight?.value && product.weight?.unit ? { "@type": "QuantitativeValue", value: product.weight.value, unitText: product.weight.unit } : undefined,
    category: categoryLabel,
    url: new URL(`/products/${product.slug}/`, siteUrl).toString(),
    additionalProperty: additionalProperty.length ? additionalProperty : undefined,
  };
}
