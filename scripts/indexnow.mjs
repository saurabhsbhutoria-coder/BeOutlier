/**
 * IndexNow (17 December 2026): tells Bing, Yandex and other IndexNow engines that pages changed.
 * Bing powers ChatGPT search, so this is the fastest way to get fresh pages in front of it.
 *
 * Run AFTER a production deploy:   npm run indexnow
 * It reads the live sitemap and submits every URL in it. The key file is public/<key>.txt.
 */
const HOST = "beoutlier.in";
const ORIGIN = `https://${HOST}`;
const KEY = "e60a874b69119c9b01cca61c6f9e9fe8";

const res = await fetch(`${ORIGIN}/sitemap.xml`);
if (!res.ok) {
  console.error(`Could not read ${ORIGIN}/sitemap.xml (${res.status}). Deploy first.`);
  process.exit(1);
}
const xml = await res.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) {
  console.error("The sitemap has no URLs.");
  process.exit(1);
}

const submit = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow answered ${submit.status} for ${urls.length} URLs.`);
console.log(submit.status === 200 || submit.status === 202 ? "Submitted." : await submit.text());
process.exit(submit.status === 200 || submit.status === 202 ? 0 : 1);
