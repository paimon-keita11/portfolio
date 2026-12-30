// Run after npm run build. Playwright intercepts every request, including the simulated production origin.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const base = "https://paimon-keita11.github.io/portfolio/";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
const context = await browser.newContext({
  permissions: ["geolocation"],
  geolocation: { latitude: 35.678, longitude: 139.755 },
  reducedMotion: "reduce",
  serviceWorkers: "block",
});
let requests = 0,
  fail = false,
  weather = 61;
await context.route("**/*", async (r) => {
  const u = new URL(r.request().url());
  if (u.host === "www.googletagmanager.com") {
    requests++;
    assert.equal(u.searchParams.get("id"), "G-TTW41CPFG6");
    return fail
      ? r.abort()
      : r.fulfill({
          contentType: "application/javascript",
          body: "/* mock */",
        });
  }
  if (u.host === "api.open-meteo.com")
    return r.fulfill({
      json: { current: { weather_code: weather } },
      headers: { "access-control-allow-origin": "*" },
    });
  const file =
    "dist/" + (u.pathname.split("/").slice(2).join("/") || "index.html");
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return r.abort();
  return r.fulfill({ path: file });
});
const p = await context.newPage();
p.setDefaultTimeout(10000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.text().includes("Content Security Policy"))
    console.log(m.text().slice(0, 140));
});
const events = () =>
  p.evaluate(() =>
    window.dataLayer.map((a) => Array.from(a)).filter((a) => a[0] === "event"),
  );
const wait = () => p.waitForTimeout(150);
const click = async (sel) => {
  const loc = p.locator(sel).first();
  await loc.evaluate((e) => e.scrollIntoView({ block: "center" }));
  await loc.click();
  await wait();
};
try {
  for (const url of [
    "http://localhost:4173/portfolio/",
    "http://127.0.0.1:5173/portfolio/",
    "https://test.invalid/portfolio/",
    base.replace("portfolio", "other"),
  ]) {
    await p.goto(url);
    await p.waitForSelector("h1");
    assert.equal(await p.evaluate(() => !!window.dataLayer), false);
  }
  assert.equal(requests, 0);
  console.log("nonproduction OK");
  await p.goto(base + "?email=privateVALUE#/?phone=privateVALUE");
  await p.waitForSelector("h1");
  assert.equal(requests, 1);
  assert.deepEqual(await p.evaluate(() => Array.from(window.dataLayer[0])), [
    "set",
    "send_page_view",
    false,
  ]);
  assert.equal(
    await p.evaluate(
      () => window.dataLayer.find((a) => a[0] === "config")[2].send_page_view,
    ),
    false,
  );
  await p.evaluate(() =>
    document.addEventListener("click", (e) => {
      if (e.target.closest('a[href^="https"]')) e.preventDefault();
    }),
  );
  await click('main a[href*="instagram"]');
  await click('[data-dog="golden"]');
  await click("[role=tab]:nth-child(2)");
  await click("[role=tab]:nth-child(2)");
  await click("button[aria-haspopup=dialog]");
  await p.waitForSelector("dialog[open]");
  await p.keyboard.press("Escape");
  await click('nav a[href="#/certifications"]');
  await p.locator("[role=tab]").first().focus();
  await p.keyboard.press("ArrowRight");
  await p.goBack();
  await wait();
  await p.goForward();
  await wait();
  await click("#theme");
  await click("#language");
  await click('[aria-label="Play animations"]');
  for (const [code, name] of [
    [61, "rain"],
    [71, "snow"],
    [0, "sun"],
  ]) {
    weather = code;
    await click('button[aria-label^="Show local"]');
    await p.waitForSelector("[data-weather=" + name + "]", {
      state: "attached",
    });
    await click('button[aria-label*="Turn off weather"]');
  }
  await click('[aria-label="Pause animations"]');
  await p.goto(base + "?email=privateVALUE#/articles");
  await wait();
  await p.waitForSelector('a[href*="/items/"]');
  await p.locator("input[type=search]").fill("privateVALUE");
  await p.waitForSelector('a[href*="/items/"]', { state: "detached" });
  await p.locator("input[type=search]").fill("");
  await click('a[href*="/items/"]');
  await p.goto(base + "?email=privateVALUE#/articles?query=secret");
  await wait();
  const all = await events();
  const views = all.filter((a) => a[1] === "page_view");
  console.log(
    all.map((a) => a[1]),
    views.map((a) => a[2].page_location),
  );
  assert.deepEqual(
    views.map((a) => a[2].page_location),
    ["", "works", "certifications", "works", "certifications", "articles"].map(
      (x) => base + "#/" + x,
    ),
  );
  views
    .slice(1)
    .forEach((a, i) =>
      assert.equal(a[2].page_referrer, views[i][2].page_location),
    );
  assert(
    !/privateVALUE|secret|35\.7|139\.8|latitude|longitude|KEITA/.test(
      JSON.stringify(await p.evaluate(() => window.dataLayer)),
    ),
  );
  for (const k of [
    "dog_navigation_click",
    "menu_navigation_click",
    "work_filter_change",
    "work_detail_view",
    "certification_filter_change",
    "theme_change",
    "language_change",
    "social_link_click",
    "article_click",
    "animation_toggle",
  ])
    assert.equal(
      all.filter((a) => a[1] === k).length,
      k === "animation_toggle" ? 2 : 1,
      k,
    );
  await p.reload();
  await wait();
  assert.equal((await events()).length, 1);
  fail = true;
  await p.goto(base + "#/todo");
  await p.reload();
  await wait();
  await click('footer a[href="#/privacy"]');
  assert(
    await p
      .locator("article")
      .innerText()
      .then((s) => s.includes("GA4")),
  );
  assert.equal(requests, 4);
  await p.goto(base + "#/");
  await wait();
  const targets = await p
    .locator("main [data-dog]")
    .evaluateAll((els) => els.map((e) => e.hash));
  assert.equal(targets.length, 7);
  for (const hash of targets) {
    await click('main [data-dog][href="' + hash + '"]');
    assert.equal(new URL(p.url()).hash, hash);
    await p.goBack();
    await wait();
  }
  fail = false;
  for (const path of [
    "about",
    "skills",
    "works",
    "certifications",
    "articles",
    "todo",
    "contact",
    "privacy",
  ]) {
    await p.goto(base + "?test=" + path + "#/" + path);
    await p.waitForSelector("h1");
    const loaded = await events();
    assert.equal(loaded.length, 1);
    assert.equal(loaded[0][2].page_location, base + "#/" + path);
    assert(loaded[0][2].page_title);
  }
  await p.setViewportSize({ width: 320, height: 568 });
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.evaluate(() => localStorage.clear());
  await p.goto(base + "?fresh=1#/");
  await p.waitForSelector("main h1");
  assert(
    await p
      .locator('main h1, main a[href^="https"], header')
      .evaluateAll((nodes) =>
        nodes.every((n) => getComputedStyle(n).opacity === "1"),
      ),
  );
  await p.locator("button[aria-expanded]").focus();
  await p.keyboard.press("Enter");
  await wait();
  assert(await p.evaluate(() => document.activeElement.matches("nav a")));
  await p.keyboard.press("Escape");
  assert(
    await p.evaluate(() =>
      document.activeElement.matches("button[aria-expanded]"),
    ),
  );
  assert.deepEqual(errors, []);
  console.log("all passed");
} finally {
  await browser.close();
}
