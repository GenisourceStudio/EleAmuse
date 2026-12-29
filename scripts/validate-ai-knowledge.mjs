import fs from "node:fs";

const faq = JSON.parse(fs.readFileSync(new URL("../src/data/buyer-faq.json", import.meta.url), "utf8"));
const products = JSON.parse(fs.readFileSync(new URL("../src/data/products.json", import.meta.url), "utf8"));
const categories = JSON.parse(fs.readFileSync(new URL("../src/data/category-seo.ts", import.meta.url), "utf8").toString());
const errors = [];
const ids = new Set();
const allowedTypes = new Set([
  "published-guidance",
  "general-buying-guidance",
  "product-specific-confirmation",
  "sales-confirmation-required",
  "written-confirmation-required",
  "market-and-model-specific-confirmation",
]);
const knownSlugs = new Set(products.filter((p) => p.status === "active").map((p) => p.slug));
const knownTopics = new Set(["quotations","ordering","production","shipping","technical","operation","quality-control","after-sales","compliance"]);

for (const item of faq) {
  const prefix = "FAQ " + (item?.id || "(missing id)");
  if (!item || typeof item !== "object") { errors.push("FAQ item must be an object"); continue; }
  if (!item.id || ids.has(item.id)) errors.push(prefix + ": id is missing or duplicated");
  ids.add(item.id);
  if (!knownTopics.has(item.topic)) errors.push(prefix + ": unknown topic");
  if (!item.question?.trim() || !item.answer?.trim()) errors.push(prefix + ": question and answer are required");
  if (!allowedTypes.has(item.answerType)) errors.push(prefix + ": unsupported answerType");
  if (!Array.isArray(item.sourceUrls) || item.sourceUrls.length === 0) errors.push(prefix + ": at least one source URL is required");
  for (const source of item.sourceUrls || []) {
    try {
      const url = new URL(source);
      if (url.origin !== "https://www.ele-amuse.com") errors.push(prefix + ": source must use the canonical official origin");
      if (!url.pathname.startsWith("/")) errors.push(prefix + ": source URL must be a site path");
    } catch { errors.push(prefix + ": invalid source URL " + source); }
  }
  if (item.answerType !== "published-guidance" && (!Array.isArray(item.mustConfirm) || item.mustConfirm.length === 0)) {
    errors.push(prefix + ": non-published guidance must list facts to confirm");
  }
  if (item.mustConfirm !== undefined && (!Array.isArray(item.mustConfirm) || item.mustConfirm.some((v) => typeof v !== "string" || !v.trim()))) {
    errors.push(prefix + ": mustConfirm must contain non-empty strings");
  }
}

if (faq.length === 0) errors.push("FAQ knowledge base is empty");
if (products.filter((p) => p.status === "active").length !== 168) errors.push("Unexpected active product count; review governance baseline");
if (errors.length) {
  console.error(errors.join("\\n"));
  process.exit(1);
}
console.log(`AI knowledge validation passed: ${faq.length} FAQs, ${ids.size} unique IDs, canonical official sources present; ${products.filter((p) => p.status === "active").length} active products.`);
