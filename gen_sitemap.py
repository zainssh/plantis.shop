#!/usr/bin/env python3
"""Generate sitemap.xml from the top-level HTML pages."""
import datetime
import glob

DOMAIN = "https://plantes.shop"
TODAY = datetime.date.today().isoformat()

# Pages that should not be advertised in the sitemap.
EXCLUDE = {"Crotone-Hawai.html"}


def loc_for(filename):
    if filename == "index.html":
        return f"{DOMAIN}/"
    return f"{DOMAIN}/{filename}"


def priority_for(filename):
    if filename == "index.html":
        return "1.0"
    if not filename.startswith("product-"):
        return "0.8"  # category / landing pages
    return "0.6"  # individual products


def main():
    files = sorted(f for f in glob.glob("*.html") if f not in EXCLUDE)
    # index first
    files = ["index.html"] + [f for f in files if f != "index.html"]

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for f in files:
        changefreq = "weekly" if not f.startswith("product-") else "monthly"
        lines.append("  <url>")
        lines.append(f"    <loc>{loc_for(f)}</loc>")
        lines.append(f"    <lastmod>{TODAY}</lastmod>")
        lines.append(f"    <changefreq>{changefreq}</changefreq>")
        lines.append(f"    <priority>{priority_for(f)}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>")

    with open("sitemap.xml", "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"sitemap.xml written with {len(files)} URLs")


if __name__ == "__main__":
    main()
