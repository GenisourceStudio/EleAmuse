#!/usr/bin/env python3
"""Import the Ele-Amuse image archive into public/img and localize product image URLs."""
from __future__ import annotations

import json
import pathlib
import sys
import zipfile

ARCHIVE = pathlib.Path(sys.argv[1])
ROOT = pathlib.Path.cwd()
PUBLIC_IMG = ROOT / "public" / "img"
PRODUCTS = ROOT / "src" / "data" / "products.json"
OLD_BASE = "https://ele-amuse-kd2a31sex-dinghdongs-projects.vercel.app"

if not ARCHIVE.is_file():
    raise SystemExit(f"Image archive not found: {ARCHIVE}")

copied = 0
with zipfile.ZipFile(ARCHIVE) as zf:
    for info in zf.infolist():
        name = info.filename.replace("\\", "/")
        if info.is_dir() or not name.startswith("img/"):
            continue
        parts = pathlib.PurePosixPath(name).parts
        if any(part in ("__MACOSX", ".DS_Store") or part.startswith("._") for part in parts):
            continue
        relative = pathlib.PurePosixPath(*parts[1:])
        if not relative.parts or ".." in relative.parts:
            raise SystemExit(f"Unsafe archive path: {name}")
        target = PUBLIC_IMG.joinpath(*relative.parts)
        target.parent.mkdir(parents=True, exist_ok=True)
        with zf.open(info) as source, target.open("wb") as output:
            output.write(source.read())
        copied += 1

if copied < 1000:
    raise SystemExit(f"Archive looks incomplete: imported only {copied} image files")

products = json.loads(PRODUCTS.read_text(encoding="utf-8"))
missing = []
for product in products:
    for field in ("image", "imageCard"):
        value = product.get(field)
        if isinstance(value, str):
            value = value.replace(OLD_BASE, "")
            product[field] = value
            if value.startswith("/img/") and not (ROOT / "public" / value.lstrip("/")).is_file():
                missing.append((product.get("slug"), field, value))
    images = product.get("images") or []
    for index, value in enumerate(images):
        if isinstance(value, str):
            value = value.replace(OLD_BASE, "")
            images[index] = value
            if value.startswith("/img/") and not (ROOT / "public" / value.lstrip("/")).is_file():
                missing.append((product.get("slug"), f"images[{index}]", value))

if missing:
    preview = chr(10).join(f"{slug} {field}: {path}" for slug, field, path in missing[:30])
    raise SystemExit(f"{len(missing)} product image references are missing:" + chr(10) + preview)

PRODUCTS.write_text(json.dumps(products, ensure_ascii=False, indent=2) + chr(10), encoding="utf-8")
print(f"Imported {copied} image files; validated local image references for {len(products)} products.")
