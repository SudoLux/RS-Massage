import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function getWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

async function render(path = "/") {
  const worker = await getWorker();
  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Rachel Suen's production home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Personalized care for the body you live in/i);
  assert.match(html, /Rachel Suen/i);
  assert.match(html, /Book a Session/i);
  assert.match(html, /OR LMT #28064/i);
  assert.match(html, /application\/ld\+json/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("server-renders every primary route", async () => {
  const pages = [
    ["/", /Personalized care for the body you live in/i],
    ["/services", /Thoughtful bodywork, composed for you/i],
    ["/about", /Care shaped by curiosity, compassion, and connection/i],
    ["/faqs-policies", /A clear, comfortable start/i],
    ["/book", /Your next session starts here/i],
  ];

  for (const [path, expected] of pages) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, expected, path);
    assert.match(html, /<main[^>]*id="main-content"/i, path);
    const main = html.match(/<main[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/i);
    assert.ok(main, `${path} includes a complete main element`);
    assert.ok(main[1].replace(/<[^>]+>/g, "").trim().length > 120, `${path} main is meaningful`);
    assert.doesNotMatch(html, /maternity|tentative return|August 3/i, path);
    assert.match(html, /8502B SW Terwilliger Blvd/i, path);
    assert.match(html, /instagram\.com\/rachelsuen\.lmt/i, path);
  }
});

test("keeps confirmed business data and integrations centralized and correct", async () => {
  const content = await readFile(
    new URL("../content/site.ts", import.meta.url),
    "utf8",
  );

  assert.match(content, /owner=36697330/);
  assert.match(content, /massagetherapywithrachel\.as\.me\/schedule\/2e517c53/);
  assert.match(content, /8502B SW Terwilliger Blvd/);
  assert.match(content, /\(971\) 245-2285/);
  assert.match(content, /instagram\.com\/rachelsuen\.lmt/);
  assert.match(content, /minutes: 60[\s\S]*?price: 120/);
  assert.match(content, /minutes: 75[\s\S]*?price: 135/);
  assert.match(content, /minutes: 90[\s\S]*?price: 155/);
  assert.match(content, /day: "Sunday"[\s\S]*?closes: "15:00"[\s\S]*?display: "10am–3pm"/);
  assert.match(content, /day: "Monday"[\s\S]*?opens: "10:00"[\s\S]*?closes: "15:00"/);
  assert.match(content, /day: "Tuesday"[\s\S]*?opens: "13:00"[\s\S]*?closes: "18:00"[\s\S]*?display: "1pm–6pm"/);
  assert.match(content, /rs-meassage-image3\.jpg/);
  assert.match(content, /rs-meassage-image6\.jpg/);
  assert.match(content, /8502B%20SW%20Terwilliger/);
  assert.doesNotMatch(content, /maternity|tentativeReturn|August 3/i);
  assert.doesNotMatch(content, /day: "Thursday"|day: "Friday"/);
  assert.doesNotMatch(content, /studio\.jpg|studio-900\.jpg|treatment\.webp/);
  assert.doesNotMatch(content, /8502 SW Terwilliger Blvd/i);
  assert.doesNotMatch(content, /blueprintcatalogen/i);
});

test("book route includes resilient Acuity and map fallbacks", async () => {
  const response = await render("/book");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /Online appointment scheduler/i);
  assert.match(html, /Schedule a massage session with Rachel Suen/i);
  assert.match(html, /Open Scheduler/i);
  assert.match(html, /massagetherapywithrachel\.as\.me\/schedule\/2e517c53/i);
  assert.match(html, /<noscript>/i);
  assert.match(html, /Map of Rachel Suen’s massage studio/i);
  assert.match(html, /output=embed/i);
  assert.match(html, /Get Directions/i);
  assert.match(html, /8502B SW Terwilliger Blvd/i);
});

test("rates render on the home and services routes", async () => {
  for (const path of ["/", "/services"]) {
    const response = await render(path);
    const html = await response.text();
    assert.match(html, /60[\s\S]*?minutes[\s\S]*?\$120/i, path);
    assert.match(html, /75[\s\S]*?minutes[\s\S]*?\$135/i, path);
    assert.match(html, /90[\s\S]*?minutes[\s\S]*?\$155/i, path);
  }
});

test("current availability renders on the home, book, and footer content", async () => {
  for (const path of ["/", "/book"]) {
    const response = await render(path);
    const html = await response.text();
    assert.match(html, /Sunday[\s\S]*?10am–3pm/i, path);
    assert.match(html, /Monday[\s\S]*?10am–3pm/i, path);
    assert.match(html, /Tuesday[\s\S]*?1pm–6pm/i, path);
    assert.doesNotMatch(html, /Thursday|Friday/i, path);
  }

  const homeHtml = await (await render("/")).text();
  assert.match(homeHtml, /Sun 10am–3pm · Mon 10am–3pm · Tue 1pm–6pm/i);
});

test("local practitioner, studio, and treatment images are present", async () => {
  const assets = [
    "../public/images/rachel-suen.jpg",
    "../public/images/rachel-suen-900.jpg",
    "../public/images/rs-meassage-image3.jpg",
    "../public/images/rs-meassage-image3-900.jpg",
    "../public/images/rs-meassage-image6.jpg",
    "../public/images/rs-meassage-image6-960.jpg",
    "../public/images/curtain-light.webp",
    "../public/og.png",
  ];

  for (const asset of assets) {
    const info = await stat(new URL(asset, import.meta.url));
    assert.ok(info.size > 10_000, `${asset} is a non-empty local image`);
  }
});

test("sitemap and robots expose all review routes", async () => {
  const sitemapResponse = await render("/sitemap.xml");
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  for (const path of ["/services", "/about", "/faqs-policies", "/book"]) {
    assert.match(sitemap, new RegExp(path.replace("/", "\\/")));
  }
  assert.match(sitemap, /rachel-suen-massage-portland\.sudolux\.chatgpt\.site/);

  const robotsResponse = await render("/robots.txt");
  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  assert.match(robots, /Allow: \//i);
  assert.doesNotMatch(robots, /Disallow: \//i);
});
