import { navigation } from "../analytics";
import { useLanguage } from "../data/language";
import { Link } from "react-router-dom";
import { useState } from "react";
import { dogs, destinations } from "../data/content";
import s from "../styles/site.module.css";
const labels = [
  "サモエド",
  "シベリアンハスキー",
  "ゴールデンレトリバー",
  "柴犬",
  "ボーダーコリー",
  "首をかしげた黒柴",
  "片耳を折った白茶の犬",
];
const eyes = [
  [
    [43, 24],
    [54, 20],
  ],
  [
    [48, 23],
    [59, 22],
  ],
  [
    [42, 14],
    [55, 11],
  ],
  [
    [47, 21],
    [59, 19],
  ],
  [
    [38, 21],
    [51, 23],
  ],
  [
    [50, 29],
    [60, 23],
  ],
  [
    [33, 25],
    [48, 27],
  ],
];
export function Dog({ index: i }: { index: number }) {
  const { label } = useLanguage();
  const [delay] = useState(() => -Math.random() * 6 + "s");
  const dog = dogs[i],
    page = destinations[i],
    src = "./images/dogs/" + dog + ".webp";
  const image = {
    src,
    srcSet:
      "./images/dogs/small/" +
      dog +
      ".webp 320w, " +
      src +
      " " +
      (i >= 5 ? 600 : 512) +
      "w",
    sizes: "(max-width: 900px) 40vw, 22vw",
    decoding: "async" as const,
  };
  return (
    <Link
      onClick={() => navigation(page, dog)}
      data-dog={dog}
      aria-label={label(page) + " ｜ " + label(labels[i])}
      className={s.dog}
      to={"/" + page.toLowerCase()}
    >
      <div style={{ animationDelay: delay }}>
        <img alt={label(labels[i])} {...image} />
        <img
          style={{ animationDelay: delay }}
          className={s.part}
          {...image}
          alt=""
        />
        {eyes[i].map(([x, y]) => (
          <i
            key={x}
            style={{ left: x + "%", top: y + "%", animationDelay: delay }}
          />
        ))}
      </div>
      <span>{label(page)}</span>
    </Link>
  );
}
