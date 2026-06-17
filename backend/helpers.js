/**
 * Turn a company display name into a URL-safe slug used as the primary key.
 * e.g. "Acme Corp Ltd" -> "acme-corp-ltd"
 */
function slugify(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // strip non-alphanumeric
    .replace(/\s+/g, "-") // spaces -> hyphens
    .replace(/-+/g, "-"); // collapse double hyphens
}

module.exports = { slugify };
