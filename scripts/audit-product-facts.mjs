import fs from "node:fs";
import path from "node:path";

const products = JSON.parse(fs.readFileSync(new URL("../src/data/products.json", import.meta.url), "utf8"))
  .filter((product) => product.status === "active");
const groups = {
  electrical: ["power.voltage", "power.frequency", "power.phase", "power.current", "power.watts", "power.plug"],
  operation: ["operation.players", "operation.payment", "operation.language", "operation.softwareVersion", "operation.accessories"],
  physical: ["dimensions.length", "dimensions.width", "dimensions.height", "weight.value"],
  logistics: ["shipping.packedDimensions.length", "shipping.packedDimensions.width", "shipping.packedDimensions.height", "shipping.packedWeight.value", "shipping.packingMethod", "shipping.cartonCount", "shipping.incoterm"],
  compliance: ["compliance.market", "compliance.standard", "compliance.documentReference", "compliance.issuer", "compliance.validUntil"],
};
const get = (object, field) => field.split(".").reduce((value, key) => value?.[key], object);
const populated = (value) => value !== undefined && value !== null && value !== "" &&
  !(typeof value === "string" && ["tbd", "unknown", "n/a", "to be confirmed"].includes(value.trim().toLowerCase()));
const activeFields = [...new Set(Object.values(groups).flat())];
const totals = Object.fromEntries(activeFields.map((field) => [field, { populated: 0, sourced: 0, unsupported: 0 }]));
const rows = [];
const anomalies = [];

for (const product of products) {
  const sources = Array.isArray(product.factSources) ? product.factSources : [];
  const sourceFields = new Set(sources.map((source) => source?.field).filter(Boolean));
  let productPopulated = 0;
  let productSourced = 0;
  const missing = [];
  const unsupported = [];

  for (const field of activeFields) {
    const value = get(product, field);
    const hasValue = populated(value);
    const hasSource = sourceFields.has(field);
    if (hasValue) {
      totals[field].populated++;
      productPopulated++;
      if (hasSource) {
        totals[field].sourced++;
        productSourced++;
      } else {
        totals[field].unsupported++;
        unsupported.push(field);
      }
    } else {
      missing.push(field);
    }
    if (hasSource && !hasValue) {
      anomalies.push({ sku: product.sku, slug: product.slug, field, issue: "source_without_published_value" });
    }
  }

  for (const source of sources) {
    if (!activeFields.includes(source?.field)) {
      anomalies.push({ sku: product.sku, slug: product.slug, field: source?.field || "", issue: "source_field_not_in_audited_fact_contract" });
    }
    if (!source?.sourceType || !source?.reference) {
      anomalies.push({ sku: product.sku, slug: product.slug, field: source?.field || "", issue: "incomplete_source_record" });
    }
  }

  rows.push({
    sku: product.sku || "",
    slug: product.slug,
    name: product.name,
    populatedFactCount: productPopulated,
    sourcedFactCount: productSourced,
    unsupportedFactCount: unsupported.length,
    missingFactCount: missing.length,
    unsupportedFields: unsupported.join(";"),
    missingFields: missing.join(";"),
    priority: missing.length + unsupported.length > 0 ? "ACTION_REQUIRED" : "COMPLETE",
  });
}

const groupSummary = Object.entries(groups).map(([group, fields]) => {
  const populatedCount = fields.reduce((sum, field) => sum + totals[field].populated, 0);
  const sourcedCount = fields.reduce((sum, field) => sum + totals[field].sourced, 0);
  const possible = products.length * fields.length;
  return {
    group, fieldCount: fields.length, possibleFacts: possible, populatedFacts: populatedCount,
    sourcedFacts: sourcedCount, missingFacts: possible - populatedCount,
    unsupportedFacts: fields.reduce((sum, field) => sum + totals[field].unsupported, 0),
    populationCoveragePercent: possible ? Number((populatedCount / possible * 100).toFixed(1)) : 0,
    evidenceCoveragePercent: populatedCount ? Number((sourcedCount / populatedCount * 100).toFixed(1)) : 0,
  };
});
const summary = {
  generatedAt: new Date().toISOString(),
  activeProductCount: products.length,
  auditedFactFieldCount: activeFields.length,
  possibleFactCount: products.length * activeFields.length,
  populatedFactCount: Object.values(totals).reduce((sum, item) => sum + item.populated, 0),
  sourcedFactCount: Object.values(totals).reduce((sum, item) => sum + item.sourced, 0),
  unsupportedFactCount: Object.values(totals).reduce((sum, item) => sum + item.unsupported, 0),
  anomalyCount: anomalies.length,
  groups: groupSummary,
  fields: totals,
  anomalies,
  products: rows.sort((a, b) => b.unsupportedFactCount - a.unsupportedFactCount || b.missingFactCount - a.missingFactCount || a.slug.localeCompare(b.slug)),
};
const outputDir = path.resolve("reports");
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "product-fact-audit.json"), JSON.stringify(summary, null, 2) + "\n");
const columns = ["priority", "sku", "slug", "name", "populatedFactCount", "sourcedFactCount", "unsupportedFactCount", "missingFactCount", "unsupportedFields", "missingFields"];
const csv = [columns.join(","), ...summary.products.map((row) => columns.map((key) => '"' + String(row[key] ?? "").replace(/"/g, '""') + '"').join(","))].join("\n") + "\n";
fs.writeFileSync(path.join(outputDir, "product-fact-audit.csv"), csv);
console.log(JSON.stringify({
  activeProductCount: summary.activeProductCount,
  possibleFactCount: summary.possibleFactCount,
  populatedFactCount: summary.populatedFactCount,
  sourcedFactCount: summary.sourcedFactCount,
  unsupportedFactCount: summary.unsupportedFactCount,
  anomalyCount: summary.anomalyCount,
  groups: summary.groups,
  reports: ["reports/product-fact-audit.json", "reports/product-fact-audit.csv"],
}, null, 2));
