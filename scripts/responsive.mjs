import sharp from "sharp";
import { dogs } from "../src/data/content.ts";
import { mkdir } from "node:fs/promises";
const dir = "public/images/dogs/";
await mkdir(dir + "small", { recursive: true });
await Promise.all(
  [...dogs, "sleep"].map((d) =>
    sharp(dir + d + ".webp")
      .resize(d === "sleep" ? 230 : 320)
      .webp({ quality: 87 })
      .toFile(dir + "small/" + d + ".webp"),
  ),
);
