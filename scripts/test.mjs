import test from "node:test";
import assert from "node:assert/strict";
import { filter } from "../src/data/filter.ts";
import {
  certificates,
  dogs,
  destinations,
  pages,
} from "../src/data/content.ts";
import { existsSync } from "node:fs";
test("dog links and assets", () =>
  dogs.forEach((dog, i) => {
    assert.ok(pages.includes(destinations[i]));
    assert.ok(existsSync("public/images/dogs/" + dog + ".webp"));
  }));
test("credentials include the requested additions without duplicates", () => {
  const titles = Object.values(certificates)
    .flat()
    .map((c) => c.title);
  assert.equal(new Set(titles).size, titles.length);
  for (const title of [
    "AWS Certified Cloud Practitioner",
    "AZ-900",
    "SC-900",
    "AI-102",
    "PHP7技術者認定初級試験",
    "ITパスポート試験",
    "情報セキュリティマネジメント試験",
    "認定ネットワークディフェンダー（CND）",
  ])
    assert.ok(titles.includes(title));
});
test("search and sorting", () => {
  const data = [
    { title: "React", tags: ["Web"], date: "2025-01-01", likes: 5 },
    { title: "Vue", tags: [], date: "2026-01-01", likes: 2 },
  ];
  assert.equal(filter(data, "rea", "Web", "date").length, 1);
  assert.equal(filter(data, "", "", "date")[0].title, "Vue");
  assert.equal(filter(data, "", "", "likes")[0].title, "React");
});

import { weatherEffect, forecastUrl } from "../src/data/weather.ts";
test("weather effects and fallback", () => {
  for (const [code, expected] of [
    [0, "sun"],
    [1, "sun"],
    [61, "rain"],
    [82, "rain"],
    [73, "snow"],
    [86, "snow"],
    [3, null],
    [45, null],
    [undefined, null],
  ])
    assert.equal(weatherEffect(code), expected);
  const query = new URL(forecastUrl({ latitude: 35.681, longitude: 139.767 }))
    .searchParams;
  assert.equal(query.get("latitude"), "35.7");
  assert.equal(query.get("longitude"), "139.8");
});
