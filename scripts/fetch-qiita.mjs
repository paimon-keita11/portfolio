import { writeFile, rename } from "node:fs/promises";
const path = "src/data/articles.json";
try {
  const items = [];
  for (let page = 1; ; page++) {
    const token = process.env.QIITA_TOKEN;
    const response = await fetch(
      "https://qiita.com/api/v2/users/keitakei777/items?per_page=100&page=" +
        page,
      {
        headers: token ? { Authorization: "Bearer " + token } : {},
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok) throw Error(String(response.status));
    const list = await response.json();
    for (const { title, url, created_at, likes_count, tags } of list) {
      if (
        !title ||
        !url.startsWith("https://qiita.com/") ||
        !Date.parse(created_at) ||
        typeof likes_count !== "number"
      )
        throw Error("invalid item");
      items.push({
        title,
        url,
        date: created_at,
        likes: likes_count,
        tags: tags.map((t) => t.name),
      });
    }
    if (list.length < 100) break;
  }
  if (!items.length || new Set(items.map((i) => i.url)).size !== items.length)
    throw Error("empty or duplicate");
  await writeFile(path + ".tmp", JSON.stringify(items, null, 2) + "\n");
  await rename(path + ".tmp", path);
  console.log(items.length + " articles");
} catch (error) {
  console.warn(
    "Qiita の前回データを維持します",
    error.message,
    error.cause?.code,
  );
}
