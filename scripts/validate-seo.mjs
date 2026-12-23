/**
 * SEO and structured data check (17 December 2026). Run against a running build:
 *   npm run build && npm start      (in one terminal)
 *   npm run validate:seo            (in another; or: node scripts/validate-seo.mjs http://localhost:3001)
 *
 * For every page in the sitemap plus a few extras it checks:
 *  - exactly one <h1>, and its text (printed, so jammed words are easy to spot)
 *  - title 60 characters or fewer, description 150 to 160, both unique
 *  - canonical and og:url absolute, on https://beoutlier.in, and pointing at the page itself
 *  - every JSON-LD block parses, has @context schema.org, and each node has the properties
 *    Google needs for its type (Organization, WebSite, EducationEvent, Course, FAQPage,
 *    BreadcrumbList, Person, ItemList, WebPage)
 *  - every FAQPage question also appears as visible text on the page
 *  - every <img> has an alt attribute
 * Exits 1 on any error. Warnings do not fail.
 */
const BASE = (process.argv[2] || "http://localhost:3001").replace(/\/$/, "");
const ORIGIN = "https://beoutlier.in";
const EXTRA = ["/hackathon/complete", "/founders-workshop/complete", "/apply/thank-you", "/this-page-does-not-exist"];

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const meta = (html, attr, name) => {
  const m = html.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, "i"));
  return m ? decode((m[0].match(/content="([^"]*)"/i) || [])[1] ?? "") : null;
};

const REQUIRED = {
  EducationalOrganization: ["name", "url", "logo", "address", "email", "telephone"],
  WebSite: ["name", "url"],
  EducationEvent: ["name", "startDate", "endDate", "location", "eventStatus", "eventAttendanceMode", "organizer", "image", "description"],
  Course: ["name", "description", "provider"],
  FAQPage: ["mainEntity"],
  BreadcrumbList: ["itemListElement"],
  Person: ["name"],
  ItemList: ["itemListElement"],
  WebPage: ["url", "name", "dateModified"],
  Offer: ["price", "priceCurrency", "url"],
  Place: ["name", "address"],
  PostalAddress: ["addressLocality", "addressCountry"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  ListItem: ["position"],
};

function checkNode(page, node, path) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) return node.forEach((n, i) => checkNode(page, n, `${path}[${i}]`));
  const type = node["@type"];
  if (type && REQUIRED[type]) {
    for (const k of REQUIRED[type]) if (node[k] === undefined || node[k] === "" || (Array.isArray(node[k]) && !node[k].length)) err(page, `${type} at ${path} is missing "${k}"`);
  }
  if (type === "ListItem" && !node.item && !node.name) err(page, `ListItem at ${path} has neither item nor name`);
  if (type === "Offer" && node.price !== undefined && typeof node.price !== "number" && isNaN(Number(node.price))) err(page, `Offer price is not a number`);
  for (const k of ["url", "item", "logo"]) {
    const v = typeof node[k] === "string" ? node[k] : null;
    if (v && v.startsWith("http") && !v.startsWith(ORIGIN) && !v.includes("instagram.com") && !v.includes("linkedin.com")) err(page, `${type ?? "node"}.${k} is not on ${ORIGIN}: ${v}`);
  }
  for (const [k, v] of Object.entries(node)) if (v && typeof v === "object" && k !== "@context") checkNode(page, v, `${path}.${k}`);
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "") || "/");
for (const p of paths) if (!sitemap.includes(`${ORIGIN}${p === "/" ? "" : p}</loc>`)) err("sitemap", `not an apex URL: ${p}`);

const titles = new Map();
const descs = new Map();
const types = new Set();

for (const path of [...paths, ...EXTRA]) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  const html = await res.text();
  const page = path;
  const isExtra = EXTRA.includes(path);
  if (path === "/this-page-does-not-exist") {
    if (res.status !== 404) err(page, `expected 404, got ${res.status}`);
    if (!/noindex/i.test(meta(html, "name", "robots") ?? "")) err(page, "404 page is not noindex");
    continue;
  }
  if (res.status !== 200) {
    err(page, `status ${res.status}`);
    continue;
  }
  const robots = meta(html, "name", "robots") ?? "";
  const noindex = /noindex/i.test(robots);

  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => text(m[1]));
  if (h1s.length !== 1) err(page, `${h1s.length} h1 elements`);
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] ?? "");
  const desc = meta(html, "name", "description") ?? "";
  console.log(`\n${page}  [${res.status}${noindex ? ", noindex" : ""}]\n  h1:    ${h1s.join(" | ")}\n  title: ${title} (${title.length})\n  desc:  ${desc.length} chars`);

  if (!isExtra && !noindex) {
    if (title.length > 60) err(page, `title is ${title.length} characters`);
    if (desc.length < 150 || desc.length > 160) err(page, `description is ${desc.length} characters`);
    if (titles.has(title)) err(page, `title duplicates ${titles.get(title)}`);
    if (descs.has(desc)) err(page, `description duplicates ${descs.get(desc)}`);
    titles.set(title, page);
    descs.set(desc, page);

    const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i) || [])[1];
    const want = `${ORIGIN}${path === "/" ? "" : path}`;
    if (!canonical) err(page, "no canonical");
    else if (canonical.replace(/\/$/, "") !== want) err(page, `canonical ${canonical} is not ${want}`);
    const ogUrl = meta(html, "property", "og:url");
    if (!ogUrl) err(page, "no og:url");
    else if (ogUrl.replace(/\/$/, "") !== want) err(page, `og:url ${ogUrl} is not ${want}`);
    if (!meta(html, "property", "og:image")) warn(page, "no og:image");
  }

  if (/www\.beoutlier\.in/.test(html)) err(page, "mentions www.beoutlier.in");

  for (const img of html.matchAll(/<img\b[^>]*>/gi)) if (!/\salt=/.test(img[0])) err(page, `img without alt: ${img[0].slice(0, 90)}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const visible = text(html);
  for (const raw of blocks) {
    let doc;
    try {
      doc = JSON.parse(raw);
    } catch (e) {
      err(page, `JSON-LD does not parse: ${e.message}`);
      continue;
    }
    if (doc["@context"] !== "https://schema.org") err(page, "JSON-LD @context is not https://schema.org");
    const nodes = doc["@graph"] ?? [doc];
    for (const n of nodes) {
      types.add(n["@type"]);
      checkNode(page, n, n["@type"]);
      if (n["@type"] === "FAQPage") {
        for (const q of n.mainEntity ?? []) if (!visible.includes(q.name)) err(page, `FAQ question not visible on the page: ${q.name}`);
      }
    }
  }
  if (!isExtra && path !== "/" && !noindex && !blocks.some((b) => b.includes('"BreadcrumbList"'))) err(page, "no BreadcrumbList");
  console.log(`  json-ld: ${blocks.length} block(s)`);
}

for (const t of ["EducationalOrganization", "WebSite", "EducationEvent", "Course", "FAQPage", "BreadcrumbList", "ItemList", "Person"]) {
  if (![...types].some((x) => x === t || (Array.isArray(x) && x.includes(t))) && t !== "Person") err("site", `no ${t} anywhere`);
}

console.log(`\nJSON-LD types found: ${[...types].join(", ")}`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ${warnings.join("\n  ")}`);
if (errors.length) {
  console.error(`\n${errors.length} error(s):\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`\nvalidate-seo: ${paths.length + EXTRA.length} pages checked, no errors.`);
