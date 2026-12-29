import fs from "node:fs";

const products = JSON.parse(fs.readFileSync(new URL("../src/data/products.json", import.meta.url), "utf8"));
const ids = new Set();
const slugs = new Set();
const errors = [];
const positiveNumber = (value) => typeof value === "number" && Number.isFinite(value) && value > 0;
const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;
const sourceTypes = new Set(["supplier_spec_sheet", "approved_catalogue", "nameplate_photo", "dimensioned_drawing", "packing_list", "test_report", "declaration_of_conformity", "written_confirmation"]);

for (const [index, product] of products.entries()) {
  const row = index + 1;
  if (!product.id || !product.slug || !product.name || !product.category || !product.image) {
    errors.push("Missing required field at row " + row);
  }
  if (ids.has(product.id)) errors.push("Duplicate id " + product.id);
  if (slugs.has(product.slug)) errors.push("Duplicate slug " + product.slug);
  ids.add(product.id);
  slugs.add(product.slug);

  if (product.power !== undefined) {
    if (!product.power || typeof product.power !== "object" || Array.isArray(product.power)) {
      errors.push(product.slug + ": power must be an object");
    } else {
      if (product.power.watts !== undefined && !positiveNumber(product.power.watts)) {
        errors.push(product.slug + ": power.watts must be a positive number");
      }
      for (const key of ["voltage", "frequency", "phase", "current", "plug"]) {
        if (product.power[key] !== undefined && !(nonEmpty(product.power[key]) || positiveNumber(product.power[key]))) {
          errors.push(product.slug + ": power." + key + " must be a non-empty string or positive number");
        }
      }
    }
  }

  if (product.operation !== undefined) {
    if (!product.operation || typeof product.operation !== "object" || Array.isArray(product.operation)) {
      errors.push(product.slug + ": operation must be an object");
    } else if (product.operation.players !== undefined &&
      (!Number.isInteger(product.operation.players) || product.operation.players < 1)) {
      errors.push(product.slug + ": operation.players must be a positive integer");
    }
  }

  if (product.specs !== undefined) {
    if (!Array.isArray(product.specs)) {
      errors.push(product.slug + ": specs must be an array");
    } else {
      product.specs.forEach((spec, specIndex) => {
        if (!spec || !nonEmpty(spec.label) || !(nonEmpty(spec.value) || typeof spec.value === "number")) {
          errors.push(product.slug + ": specs[" + specIndex + "] requires a non-empty label and value");
        }
      });
    }
  }

  if (product.factSources !== undefined) {
    if (!Array.isArray(product.factSources)) {
      errors.push(product.slug + ": factSources must be an array");
    } else {
      product.factSources.forEach((source, sourceIndex) => {
        const prefix = product.slug + ": factSources[" + sourceIndex + "]";
        if (!source || !nonEmpty(source.field) || !sourceTypes.has(source.sourceType) || !nonEmpty(source.reference)) {
          errors.push(prefix + " requires field, an approved sourceType and reference");
        }
        if (source?.verifiedAt !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(source.verifiedAt)) {
          errors.push(prefix + " verifiedAt must use YYYY-MM-DD");
        }
      });
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Validated ${products.length} products / ${new Set(products.map((product) => product.category)).size} categories; optional product facts and provenance are structurally valid.`);
