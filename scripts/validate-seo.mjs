import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const errors = [];
const warnings = [];
let checkedPages = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

function meta(html, key, attribute = "name") {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const tag = tags.find((candidate) => candidate.includes(attribute + '="' + key + '"'));
  const content = tag?.match(/content="([\s\S]*?)"/i)?.[1] || "";
  return content
    .replace(/&amp;/g, "&")
    .replace(/&quot;|&#34;|&#x22;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

const htmlFiles = walk(dist).filter((file) => file.endsWith(".html") && !file.endsWith("404.html"));
if (!htmlFiles.length) errors.push("No built HTML pages found in dist/.");

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const relative = path.relative(dist, file);
  checkedPages += 1;
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "";
  const description = meta(html, "description");
  const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i)?.[1] || "";
  const ogImage = meta(html, "og:image", "property");
  const jsonLd = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

  if (!title) errors.push(`${relative}: missing title`);
  if (!description) errors.push(`${relative}: missing meta description`);
  if (!canonical) errors.push(`${relative}: missing canonical URL`);
  if (!ogImage) errors.push(`${relative}: missing Open Graph image`);
  if (!meta(html, "twitter:card")) errors.push(`${relative}: missing Twitter card metadata`);
  if (!jsonLd.length) errors.push(`${relative}: missing JSON-LD structured data`);

  for (const block of jsonLd) {
    try { JSON.parse(block[1]); }
    catch { errors.push(`${relative}: invalid JSON-LD block`); }
  }
  if (/<img\b(?![^>]*\balt=)[^>]*>/i.test(html)) warnings.push(`${relative}: image without alt attribute`);
}

const productData = JSON.parse(fs.readFileSync(path.resolve("src/data/products.json"), "utf8"));
const activeProducts = productData.filter((product) => product.status === "active");
const productTitles = new Set();
const productDescriptions = new Set();
let checkedProducts = 0;

for (const product of activeProducts) {
  const relative = path.join("products", product.slug, "index.html");
  const file = path.join(dist, relative);
  if (!fs.existsSync(file)) {
    errors.push(`${relative}: missing generated product page`);
    continue;
  }

  const html = fs.readFileSync(file, "utf8");
  checkedProducts += 1;
  const title = html.split("<title>")[1]?.split("</title>")[0]?.trim() || "";
  const description = meta(html, "description");
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/i)?.[1] || "";
  const expectedCanonical = `https://www.ele-amuse.com/products/${product.slug}/`;
  const h1Count = html.split("<h1").length - 1;
  const schemaNodes = html.split('<script type="application/ld+json">').slice(1).flatMap((chunk) => {
    try {
      const parsed = JSON.parse(chunk.split("</script>")[0]);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  });

  const productNode = schemaNodes.find((node) => node["@type"] === "Product");

  if (!title.toLowerCase().includes(product.name.toLowerCase())) errors.push(`${relative}: title does not contain the product name`);
  if (productTitles.has(title)) errors.push(`${relative}: duplicate product title`);
  productTitles.add(title);
  if (description.length < 90 || description.length > 160) errors.push(`${relative}: product meta description length is ${description.length}, expected 90-160 characters`);
  if (productDescriptions.has(description)) errors.push(`${relative}: duplicate product meta description`);
  productDescriptions.add(description);
  if (canonical !== expectedCanonical) errors.push(`${relative}: canonical URL mismatch`);
  if (h1Count !== 1) errors.push(`${relative}: expected exactly one H1, found ${h1Count}`);
  if (!productNode) errors.push(`${relative}: missing Product JSON-LD schema`);
  else {
    if (productNode.name !== product.name) errors.push(`${relative}: Product schema name mismatch`);
    if (productNode.url !== expectedCanonical) errors.push(`${relative}: Product schema URL mismatch`);
    if (!Array.isArray(productNode.image) || !productNode.image.length) errors.push(`${relative}: Product schema has no images`);
    if (!productNode.category) errors.push(`${relative}: Product schema missing category`);
  }
  if (!html.includes(`/categories/${product.category}/`)) errors.push(`${relative}: missing internal link to its category page`);
}

console.log(`Product SEO validation: ${checkedProducts}/${activeProducts.length} product pages checked.`);
if (checkedProducts !== activeProducts.length) errors.push(`Expected ${activeProducts.length} product pages, found ${checkedProducts}.`);

const robotsPath = path.join(dist, "robots.txt");
if (!fs.existsSync(robotsPath)) errors.push("Missing dist/robots.txt");
else if (!/Sitemap:\s*https:\/\/www\.ele-amuse\.com\/sitemap-index\.xml/i.test(fs.readFileSync(robotsPath, "utf8"))) {
  errors.push("robots.txt does not reference the production sitemap index.");
}

if (!fs.existsSync(path.join(dist, "sitemap-index.xml"))) errors.push("Missing dist/sitemap-index.xml generated by @astrojs/sitemap.");

console.log(`SEO validation: ${checkedPages} HTML pages checked.`);
for (const warning of warnings.slice(0, 30)) console.warn(`WARN ${warning}`);
if (warnings.length > 30) console.warn(`...and ${warnings.length - 30} more image-alt warnings.`);
if (errors.length) {
  for (const error of errors) console.error(`ERROR ${error}`);
  console.error(`SEO validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`SEO validation passed with ${warnings.length} non-blocking warning(s).`);
