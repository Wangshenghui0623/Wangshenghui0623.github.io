import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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

test("server-renders the completed academic homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Shenghui Wang \| Environmental Systems &amp; AI Researcher<\/title>/i,
  );
  assert.match(html, /<html lang="zh-CN">/i);
  assert.match(html, /王盛辉/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="research"/);
  assert.match(html, /id="journey"/);
  assert.match(html, /id="teaching"/);
  assert.match(html, /id="contact"/);
  assert.match(html, /property="og:image"/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
  assert.doesNotMatch(html, /Supervisor|指導教員|毕业论文|修士論文|卒業論文/);
});

test("keeps the finished site trilingual and free of starter code", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /type Language = "zh" \| "ja" \| "en"/);
  assert.match(page, /const translations = \{/);
  assert.match(page, /zh: \{/);
  assert.match(page, /ja: \{/);
  assert.match(page, /en: \{/);
  assert.match(page, /window\.localStorage\.setItem\("site-language"/);
  assert.match(layout, /Shenghui Wang \| Environmental Systems & AI Researcher/);
  assert.match(layout, /openGraph:/);
  assert.match(layout, /twitter:/);
  assert.match(css, /--font-text:/);
  assert.match(css, /--font-label:/);
  assert.match(css, /--font-accent:/);
  assert.match(css, /html:lang\(zh-CN\)/);
  assert.match(css, /html:lang\(ja\)/);
  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview/);
  assert.doesNotMatch(layout, /codex-preview|Starter Project/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(page, /\badvisor\b|thesis(Label|Original)?/);
});
