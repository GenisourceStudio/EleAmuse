import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const errors = [];
const warnings = [];
let checkedPages = 0;
const categoryClusters = JSON.parse(fs.readFileSync(path.resolve("src/data/category-clusters.json"), "utf8"));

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

const homepageFile = path.join(dist, "index.html");
if (!fs.existsSync(homepageFile)) errors.push("Missing homepage index.html for image-alt validation.");
else {
  const homepageHtml = fs.readFileSync(homepageFile, "utf8");
  const insightCards = [...homepageHtml.matchAll(/<a\b(?=[^>]*class="[^"]*home-insight-image[^"]*")[^>]*>([\s\S]*?)<\/a>/g)];
  if (insightCards.length !== 3) errors.push(`Homepage: expected 3 article insight image links, found ${insightCards.length}.`);
  for (const [index, card] of insightCards.entries()) {
    const image = card[1].match(/<img\b[^>]*>/i)?.[0] || "";
    const alt = image.match(/\balt="([^"]*)"/i)?.[1]?.trim() || "";
    if (!image || !alt) errors.push(`Homepage: article insight image ${index + 1} is missing descriptive alt text.`);
  }
  const categoryGroupCount = (homepageHtml.match(/class="home-category-group"/g) || []).length;
  if (categoryGroupCount !== categoryClusters.length) errors.push(`Homepage: expected ${categoryClusters.length} category discovery groups, found ${categoryGroupCount}.`);
  const homepageCategoryLinks = homepageHtml.split('href="/categories/').slice(1).map((part) => part.split('"')[0].split("/")[0]).filter(Boolean);
  const expectedHomepageCategories = new Set(categoryClusters.flatMap((cluster) => cluster.categories));
  for (const slug of homepageCategoryLinks) {
    if (!expectedHomepageCategories.has(slug)) errors.push(`Homepage: category discovery links to unknown category ${slug}.`);
  }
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
    if (product.sku && productNode.sku !== product.sku) errors.push(`${relative}: Product schema SKU mismatch`);
    for (const field of ["brand", "manufacturer", "model", "mpn"]) {
      if (product[field] && !productNode[field]) errors.push(`${relative}: Product schema missing source-backed ${field}`);
      if (!product[field] && productNode[field]) errors.push(`${relative}: Product schema contains unprovided ${field}`);
    }
    if (product.dimensions?.width && productNode.width?.value !== product.dimensions.width) errors.push(`${relative}: Product schema width mismatch`);
    if (product.dimensions?.height && productNode.height?.value !== product.dimensions.height) errors.push(`${relative}: Product schema height mismatch`);
    if (product.dimensions?.length && productNode.depth?.value !== product.dimensions.length) errors.push(`${relative}: Product schema depth mismatch`);
    if (product.weight?.value && productNode.weight?.value !== product.weight.value) errors.push(`${relative}: Product schema weight mismatch`);
    if (!product.dimensions && (productNode.width || productNode.height || productNode.depth)) errors.push(`${relative}: Product schema contains unprovided dimensions`);
    if (!product.weight && productNode.weight) errors.push(`${relative}: Product schema contains unprovided weight`);
  }
  if (!html.includes(`/categories/${product.category}/`)) errors.push(`${relative}: missing internal link to its category page`);
}

const productDirectoryFile = path.join(dist, "products", "index.html");
if (!fs.existsSync(productDirectoryFile)) errors.push("Missing generated product directory page.");
else {
  const directoryHtml = fs.readFileSync(productDirectoryFile, "utf8");
  const productCards = [...directoryHtml.matchAll(/<article class="card catalogue-card"[^>]*data-product-card[^>]*>/g)];
  const productLinks = [...directoryHtml.matchAll(new RegExp('href="/products/([^"]+)/"', "g"))].map((match) => match[1]);
  for (const controlId of ["product-search", "product-category", "product-players", "product-electrical", "product-sort", "product-reset", "product-result-count", "product-pagination"]) {
    if (!directoryHtml.includes(`id="${controlId}"`)) errors.push(`Product directory is missing the ${controlId} control.`);
  }
  if (productCards.length !== activeProducts.length) errors.push(`Product directory must render all ${activeProducts.length} active products; found ${productCards.length}.`);
  const uniqueProductLinks = new Set(productLinks.filter((slug) => activeProducts.some((product) => product.slug === slug)));
  if (uniqueProductLinks.size !== activeProducts.length) errors.push("Product directory contains duplicate or missing product detail links.");
  if (productCards.some((card) => !card[0].includes("data-search=") || !card[0].includes("data-players=") || !card[0].includes("data-electrical="))) errors.push("Product directory cards are missing searchable or structured filter attributes.");
  for (const product of activeProducts) {
    if (!directoryHtml.includes(`href="/products/${product.slug}/"`)) errors.push(`Product directory is missing a link for ${product.slug}.`);
  }
  if (!directoryHtml.includes("catalogue-card-meta") || !directoryHtml.includes("catalogue-spec-tags")) errors.push("Product directory cards are missing SKU/MOQ or available specification summaries.");
}
console.log(`Product SEO validation: ${checkedProducts}/${activeProducts.length} product pages checked.`);
if (checkedProducts !== activeProducts.length) errors.push(`Expected ${activeProducts.length} product pages, found ${checkedProducts}.`);

const blogData = JSON.parse(fs.readFileSync(path.resolve("src/data/blog.json"), "utf8"));
const blogTitles = new Set();
const blogDescriptions = new Set();
let checkedBlogPosts = 0;

// Prevent internal editorial instructions and unfinished placeholders from reaching published blog pages.
const editorialLeakPatterns = [
  { label: "internal editorial note", pattern: /editor'?s note|internal note|for internal use|do not publish placeholders/i },
  { label: "unfinished placeholder", pattern: /\bTODO\b|\bTBD\b|\bPLACEHOLDER\b|\[insert\b|\[confirm\b/i },
  { label: "missing-source marker", pattern: /citation needed|source needed|add source|verify this statistic/i },
];

function jsonLdNodes(html) {
  return html.split('<script type="application/ld+json">').slice(1).flatMap((chunk) => {
    try {
      const parsed = JSON.parse(chunk.split("</script>")[0]);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  });
}

function decodeText(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;|&#34;|&#x22;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

for (const post of blogData) {
  const relative = path.join("blog", post.slug, "index.html");
  for (const check of editorialLeakPatterns) {
    if (check.pattern.test(post.contentHtml || "")) {
      errors.push(`Blog source ${post.slug}: contains ${check.label}.`);
    }
  }
  const file = path.join(dist, relative);
  if (!fs.existsSync(file)) {
    errors.push(`${relative}: missing generated blog article`);
    continue;
  }

  const html = fs.readFileSync(file, "utf8");
  checkedBlogPosts += 1;
  const title = decodeText(html.split("<title>")[1]?.split("</title>")[0]?.trim() || "");
  const description = meta(html, "description");
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/i)?.[1] || "";
  const expectedCanonical = `https://www.ele-amuse.com/blog/${post.slug}/`;
  const h1Count = html.split("<h1").length - 1;
  const schemas = jsonLdNodes(html);
  const article = schemas.find((node) => node["@type"] === "BlogPosting");
  const expectedHeadline = decodeText(post.title);

  if (title.length < 30 || title.length > 70) errors.push(`${relative}: SEO title length is ${title.length}, expected 30-70 characters`);
  if (blogTitles.has(title)) errors.push(`${relative}: duplicate blog SEO title`);
  blogTitles.add(title);
  if (description.length < 120 || description.length > 160) errors.push(`${relative}: meta description length is ${description.length}, expected 120-160 characters`);
  if (blogDescriptions.has(description)) errors.push(`${relative}: duplicate blog meta description`);
  blogDescriptions.add(description);
  if (canonical !== expectedCanonical) errors.push(`${relative}: canonical URL mismatch`);
  if (h1Count !== 1) errors.push(`${relative}: expected exactly one H1, found ${h1Count}`);
  if (!article) errors.push(`${relative}: missing BlogPosting JSON-LD schema`);
  else {
    if (article.headline !== expectedHeadline) errors.push(`${relative}: BlogPosting headline mismatch`);
    if (article.mainEntityOfPage !== expectedCanonical) errors.push(`${relative}: BlogPosting URL mismatch`);
    if (!article.image || !article.datePublished || !article.keywords) errors.push(`${relative}: BlogPosting schema missing image, date or keywords`);
    if (!Number.isFinite(article.wordCount) || article.wordCount < 100) errors.push(`${relative}: BlogPosting schema has invalid wordCount`);
  }
  const relatedLinkCount = html.split('href="/blog/').length - 1;
  if (relatedLinkCount < 4) errors.push(`${relative}: expected breadcrumb and related-article internal links`);
}

console.log(`Blog SEO validation: ${checkedBlogPosts}/${blogData.length} articles checked.`);
if (checkedBlogPosts !== blogData.length) errors.push(`Expected ${blogData.length} blog articles, found ${checkedBlogPosts}.`);

const blogIndexFile = path.join(dist, "blog", "index.html");
if (!fs.existsSync(blogIndexFile)) errors.push("Missing dist/blog/index.html");
else {
  const blogIndexHtml = fs.readFileSync(blogIndexFile, "utf8");
  const blogIndexDescription = meta(blogIndexHtml, "description");
  if (blogIndexDescription.length < 120 || blogIndexDescription.length > 160) errors.push(`Blog index meta description length is ${blogIndexDescription.length}, expected 120-160 characters.`);
  const indexSchemas = jsonLdNodes(blogIndexHtml);
  const collection = indexSchemas.find((node) => node["@type"] === "CollectionPage");
  const itemList = collection?.mainEntity;
  if (!collection || itemList?.["@type"] !== "ItemList") errors.push("Blog index is missing CollectionPage / ItemList structured data.");
  else if (itemList.itemListElement?.length !== blogData.length) errors.push("Blog index ItemList does not include every article.");
}

const guidePages = [
  {
    relative: path.join("guides", "index.html"),
    expectedTitle: "Arcade Equipment Buying Resources | Ele-Amuse",
    expectedCanonical: "https://www.ele-amuse.com/guides/",
    schemaType: "CollectionPage",
  },
  {
    relative: path.join("guides", "commercial-arcade-equipment-procurement-checklist", "index.html"),
    expectedTitle: "Commercial Arcade Equipment Procurement Checklist | Ele-Amuse",
    expectedCanonical: "https://www.ele-amuse.com/guides/commercial-arcade-equipment-procurement-checklist/",
    schemaType: "Article",
  },
];

for (const guide of guidePages) {
  const file = path.join(dist, guide.relative);
  if (!fs.existsSync(file)) {
    errors.push(`${guide.relative}: missing buyer guide page`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  const title = decodeText(html.split("<title>")[1]?.split("</title>")[0]?.trim() || "");
  const description = meta(html, "description");
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/i)?.[1] || "";
  const h1Count = html.split("<h1").length - 1;
  const schemas = jsonLdNodes(html);
  const mainSchema = schemas.find((node) => node["@type"] === guide.schemaType);

  if (title.length < 30 || title.length > 70) errors.push(`${guide.relative}: SEO title length is ${title.length}, expected 30-70 characters`);
  if (description.length < 120 || description.length > 160) errors.push(`${guide.relative}: meta description length is ${description.length}, expected 120-160 characters`);
  if (canonical !== guide.expectedCanonical) errors.push(`${guide.relative}: canonical URL mismatch`);
  if (h1Count !== 1) errors.push(`${guide.relative}: expected exactly one H1, found ${h1Count}`);
  if (!mainSchema) errors.push(`${guide.relative}: missing ${guide.schemaType} JSON-LD schema`);
  if (guide.schemaType === "Article" && mainSchema) {
    if (mainSchema.mainEntityOfPage !== guide.expectedCanonical) errors.push(`${guide.relative}: Article schema URL mismatch`);
    if (!mainSchema.headline || !mainSchema.keywords) errors.push(`${guide.relative}: Article schema missing headline or keywords`);
    if (!html.includes('href="/contact/"')) errors.push(`${guide.relative}: missing quote CTA`);
    const categoryLinkCount = html.split('href="/categories/').length - 1;
    if (categoryLinkCount < 5) errors.push(`${guide.relative}: missing category internal links`);
  }
  if (guide.schemaType === "CollectionPage" && mainSchema?.mainEntity?.["@type"] !== "ItemList") errors.push("Buyer resources index is missing its ItemList.");
  if (guide.schemaType === "CollectionPage" && mainSchema?.mainEntity?.itemListElement?.length !== 6) errors.push("Buyer resources index does not list all six resources.");
}

// Validate category cluster assignments and generated related-category navigation.
const clusterAssignments = categoryClusters.flatMap((cluster) => cluster.categories);
const clusterAssignmentCounts = new Map();
for (const slug of clusterAssignments) clusterAssignmentCounts.set(slug, (clusterAssignmentCounts.get(slug) || 0) + 1);
const knownCategorySet = new Set([...new Set(activeProducts.map((product) => product.category))]);
for (const category of knownCategorySet) {
  if (clusterAssignmentCounts.get(category) !== 1) errors.push(`Category cluster mapping for ${category} must appear exactly once.`);
}
for (const slug of clusterAssignmentCounts.keys()) {
  if (!knownCategorySet.has(slug)) errors.push(`Category cluster mapping contains unknown category ${slug}.`);
}
if (clusterAssignments.length !== knownCategorySet.size) errors.push("Category cluster mapping does not cover every active category exactly once.");

// Validate every active product category has dedicated buyer-intent SEO content.
const categorySeoSource = fs.readFileSync(path.resolve("src/data/category-seo.ts"), "utf8");
const categorySeoKeys = new Set([...categorySeoSource.matchAll(/^\s*"([^"]+)":\s*\{/gm)].map((match) => match[1]));
const categoryTitles = new Set();
let checkedCategories = 0;
const activeCategories = [...new Set(activeProducts.map((product) => product.category))].sort();
for (const category of activeCategories) {
  const relative = path.join("categories", category, "index.html");
  const file = path.join(dist, relative);
  if (!categorySeoKeys.has(category)) {
    errors.push(`Category ${category} is missing dedicated category SEO content.`);
    continue;
  }
  if (!fs.existsSync(file)) {
    errors.push(`${relative}: missing generated category landing page`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  checkedCategories += 1;
  const title = decodeText(html.split("<title>")[1]?.split("</title>")[0]?.trim() || "");
  const description = meta(html, "description");
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/i)?.[1] || "";
  const h1Count = html.split("<h1").length - 1;
  const expectedCanonical = `https://www.ele-amuse.com/categories/${category}/`;
  if (!title) errors.push(`${relative}: missing SEO title`);
  if (categoryTitles.has(title)) errors.push(`${relative}: duplicate category SEO title`);
  categoryTitles.add(title);
  if (description.length < 90 || description.length > 160) errors.push(`${relative}: category meta description length is ${description.length}, expected 90-160 characters`);
  if (canonical !== expectedCanonical) errors.push(`${relative}: canonical URL mismatch`);
  if (h1Count !== 1) errors.push(`${relative}: expected exactly one H1, found ${h1Count}`);
  if (!html.includes("CATEGORY OVERVIEW") || !html.includes("Typical buyers:") || !html.includes("What to consider before buying")) {
    errors.push(`${relative}: missing buyer-intent category overview or buying considerations`);
  }
  if (!html.includes('href="/contact/') || !html.includes('href="/products/')) {
    errors.push(`${relative}: missing contact or catalogue internal link`);
  }
  const clusterNav = html.match(/<nav class="category-cluster-nav"[^>]*>([\s\S]*?)<\/nav>/i);
  const relatedCategoryLinks = clusterNav?.[1].match(/href="\/categories\/[^"]+\/"/g) || [];
  if (!clusterNav || relatedCategoryLinks.length < 1) errors.push(`${relative}: missing related category cluster navigation`);
  if (clusterNav?.[1].includes(`href="/categories/${category}/"`)) errors.push(`${relative}: category cluster navigation links to its own category`);
}
const categoryDirectoryPath = path.join(dist, "categories", "index.html");
if (!fs.existsSync(categoryDirectoryPath)) {
  errors.push("Missing generated category directory page.");
} else {
  const directoryHtml = fs.readFileSync(categoryDirectoryPath, "utf8");
  const directoryCards = [...directoryHtml.matchAll(/data-category-card[^>]*href="\/categories\/([^"]+)\/"/g)].map((match) => match[1]);
  const directoryGroups = [...directoryHtml.matchAll(/<section class="category-directory-group" data-category-group/g)].length;
  if (directoryCards.length !== activeCategories.length) errors.push("Category directory must render all " + activeCategories.length + " active categories; found " + directoryCards.length + ".");
  if (new Set(directoryCards).size !== activeCategories.length) errors.push("Category directory contains duplicate or missing category entries.");
  if (directoryGroups !== categoryClusters.length) errors.push("Category directory must render " + categoryClusters.length + " themed groups; found " + directoryGroups + ".");
  const routeSource = fs.readFileSync(path.resolve("src/pages/[...path].astro"), "utf8");
  if (!routeSource.includes('categoryGroups.forEach(function(group){group.hidden=!group.querySelector("[data-category-card]:not([hidden])");})')) errors.push("Category directory search must hide empty themed groups.");
}
console.log(`Category SEO validation: ${checkedCategories}/${activeCategories.length} category pages checked.`);
if (checkedCategories !== activeCategories.length) errors.push("Not all active product categories have generated SEO landing pages.");

const baseLayoutSource = fs.readFileSync(path.resolve("src/layouts/BaseLayout.astro"), "utf8");
const contactPageSource = fs.readFileSync(path.resolve("src/pages/[...path].astro"), "utf8");
const thankYouPageSource = fs.readFileSync(path.resolve("src/pages/contact/thank-you.astro"), "utf8");
const envExamplePath = path.resolve(".env.example");
for (const eventName of ["contact_cta_click", "product_inquiry_click", "whatsapp_click", "email_click"]) {
  if (!baseLayoutSource.includes(`"${eventName}"`)) errors.push(`Analytics instrumentation is missing the ${eventName} event.`);
}
if (!baseLayoutSource.includes("PUBLIC_GA_MEASUREMENT_ID")) errors.push("GA4 Measurement ID environment variable is not wired.");
if (!baseLayoutSource.includes("PUBLIC_GOOGLE_SITE_VERIFICATION")) errors.push("Search Console verification environment variable is not wired.");
if (!contactPageSource.includes('data-ga-form="contact"')) errors.push("Contact inquiry form is missing its analytics identifier.");
for (const token of ["new URLSearchParams(window.location.search)", 'name="product"', 'name="sku"', 'name="category"', "data-contact-whatsapp", 'form[data-ga-form="contact"] [name="message"]']) {
  if (!contactPageSource.includes(token)) errors.push(`Contact enquiry runtime prefill is missing ${token}.`);
}
for (const token of ['else if (category)', 'Estimated quantity: [please advise]', 'Please recommend suitable models', 'if (whatsapp && (product || category))']) {
  if (!contactPageSource.includes(token)) errors.push(`Category enquiry runtime prefill is missing ${token}.`);
}
if (!thankYouPageSource.includes('"generate_lead"') || !thankYouPageSource.includes('"contact_form_success"')) errors.push("Confirmed lead analytics are missing from the contact thank-you route.");
if (baseLayoutSource.includes('"generate_lead"') || baseLayoutSource.includes('"contact_form_success"')) errors.push("Confirmed lead analytics must only fire from the dedicated thank-you route to prevent duplicate conversions.");
if (!thankYouPageSource.includes('eleamuse_lead_conversion_sent')) errors.push("Confirmed lead analytics are missing session-level duplicate suppression.");
if (!fs.existsSync(envExamplePath)) errors.push("Missing .env.example for analytics configuration.");
else {
  const envExample = fs.readFileSync(envExamplePath, "utf8");
  if (!envExample.includes("PUBLIC_GA_MEASUREMENT_ID=")) errors.push(".env.example is missing PUBLIC_GA_MEASUREMENT_ID.");
  if (!envExample.includes("PUBLIC_GOOGLE_SITE_VERIFICATION=")) errors.push(".env.example is missing PUBLIC_GOOGLE_SITE_VERIFICATION.");
}

// Audit image alternative text and all generated local links.
let checkedImages = 0;
let missingImageAlt = 0;
const brokenInternalLinks = new Set();
const localPathExists = (pathname) => {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return false; }
  const normalized = decoded.replace(/\\/g, "/");
  const candidates = normalized.endsWith("/")
    ? [path.join(dist, normalized, "index.html")]
    : [path.join(dist, normalized), path.join(dist, normalized + ".html"), path.join(dist, normalized, "index.html")];
  return candidates.some((candidate) => candidate.startsWith(dist + path.sep) && fs.existsSync(candidate) && fs.statSync(candidate).isFile());
};
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const relative = path.relative(dist, file);
  for (const imageMatch of html.matchAll(/<img\b([^>]*)>/gi)) {
    checkedImages += 1;
    const alt = imageMatch[1].match(/\balt=["']([^"']*)["']/i)?.[1];
    if (alt === undefined || !alt.trim()) {
      missingImageAlt += 1;
      warnings.push(`${relative}: image has missing or empty alt text`);
    }
  }
  for (const linkMatch of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)) {
    const href = linkMatch[1].trim();
    if (!href || href.startsWith("#") || /^(?:https?:|mailto:|tel:|javascript:|data:|sms:)/i.test(href)) continue;
    const pathname = href.split(/[?#]/)[0];
    if (!pathname || !pathname.startsWith("/")) continue;
    if (!localPathExists(pathname)) brokenInternalLinks.add(`${relative} -> ${href}`);
  }
}
for (const link of brokenInternalLinks) errors.push(`Broken internal link: ${link}`);
console.log(`Internal link audit: ${brokenInternalLinks.size} broken links across ${htmlFiles.length} pages.`);
console.log(`Image alt audit: ${checkedImages} images checked; ${missingImageAlt} missing or empty alt values.`);

const robotsPath = path.join(dist, "robots.txt");
if (!fs.existsSync(robotsPath)) errors.push("Missing dist/robots.txt");
else {
  const robots = fs.readFileSync(robotsPath, "utf8");
  if (!/Sitemap:\s*https:\/\/www\.ele-amuse\.com\/sitemap-index\.xml/i.test(robots)) {
    errors.push("robots.txt does not reference the production sitemap index.");
  }
  if (!/User-agent:\s*\*/i.test(robots) || !/Allow:\s*\//i.test(robots)) {
    errors.push("robots.txt must explicitly allow crawling for the default user-agent group.");
  }
  if (/^\s*Disallow:\s*\/\s*(?:#.*)?$/im.test(robots)) {
    errors.push("robots.txt contains a broad Disallow: / rule.");
  }
}

if (!fs.existsSync(path.join(dist, "sitemap-index.xml"))) errors.push("Missing dist/sitemap-index.xml generated by @astrojs/sitemap.");

// Ensure the generated sitemap index and child sitemaps cover every canonical HTML page.
const sitemapIndexPath = path.join(dist, "sitemap-index.xml");
if (fs.existsSync(sitemapIndexPath)) {
  const sitemapFiles = walk(dist).filter((file) => /sitemap(?:-index|-\d+)?\.xml$/i.test(path.basename(file)));
  const sitemapUrls = new Set();
  for (const sitemapFile of sitemapFiles) {
    const xml = fs.readFileSync(sitemapFile, "utf8");
    for (const match of xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)) {
      sitemapUrls.add(match[1].trim().replace(/&amp;/g, "&"));
    }
  }
  let canonicalPages = 0;
  const missingSitemapUrls = [];
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/i)?.[1];
    if (!canonical || !canonical.startsWith("https://www.ele-amuse.com/")) continue;
    canonicalPages += 1;
    if (!sitemapUrls.has(canonical)) missingSitemapUrls.push(canonical);
  }
  for (const url of missingSitemapUrls) errors.push(`Canonical page missing from sitemap: ${url}`);
  console.log(`Sitemap coverage: ${sitemapUrls.size} URLs found; ${canonicalPages} canonical HTML pages checked; ${missingSitemapUrls.length} missing.`);
} else {
  errors.push("Cannot audit sitemap coverage because sitemap-index.xml is missing.");
}

const llmsPath = path.join(dist, "llms.txt");
if (!fs.existsSync(llmsPath)) errors.push("Missing dist/llms.txt.");
else {
  const llms = fs.readFileSync(llmsPath, "utf8");
  if (!llms.includes("Ele-Amuse") || !llms.includes("https://www.ele-amuse.com/")) {
    errors.push("llms.txt is missing the official brand name or canonical website URL.");
  }
}

console.log(`SEO validation: ${checkedPages} HTML pages checked.`);
for (const warning of warnings.slice(0, 30)) console.warn(`WARN ${warning}`);
if (warnings.length > 30) console.warn(`...and ${warnings.length - 30} more image-alt warnings.`);
if (errors.length) {
  for (const error of errors) console.error(`ERROR ${error}`);
  console.error(`SEO validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`SEO validation passed with ${warnings.length} non-blocking warning(s).`);
