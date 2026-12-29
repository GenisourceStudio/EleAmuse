# GEO Stage 6 Wave A — AI Discovery Index

## Purpose

Provide one stable entry point for AI crawlers, retrieval systems and human researchers to discover Ele-Amuse's public resources and machine-readable feeds without guessing URL patterns.

## Endpoint

`https://www.ele-amuse.com/ai-index.json`

The index links to the public website, catalogue, category directory, buyer resources, blog, contact page, product/category/FAQ JSON feeds, `llms.txt`, sitemap and robots policy. It includes build-time counts and explicit data-use safeguards.

## Data safeguards

- Product-feed null or absent fields remain unknown; they are not inferred.
- Prices, availability, lead time, warranty, shipping and final configuration require direct confirmation.
- Compliance claims must be scoped to the exact model, configuration and destination.
- Feeds are generated at build time; consumers should fetch the endpoint rather than assume counts remain static.

## Scope and limitations

This is a discovery manifest, not a crawler registration service, ranking signal or guarantee that any AI platform will fetch, index, cite or recommend Ele-Amuse. It does not alter robots access rules or bypass crawler policies.
