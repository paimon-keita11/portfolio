import { useId, useState, type ReactNode, type KeyboardEvent } from "react";
import s from "./Catalog.module.css";

type Tab = { label: string; image: string; alt?: string; companion?: string };
type Props = {
  title: string;
  filterLabel: string;
  paused: boolean;
  onChange?: (index: number) => void;
  tabs: Tab[];
  children: (index: number) => ReactNode;
};
export function Catalog({
  title,
  filterLabel,
  paused,
  tabs,
  children,
  onChange,
}: Props) {
  const prefix = useId();
  const [index, setIndex] = useState(0);
  function choose(next: number) {
    if (next === index) return;
    setIndex(next);
    onChange?.(next);
  }
  function keys(e: KeyboardEvent<HTMLButtonElement>) {
    const next: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const target = next[e.key];
    if (target === undefined) return;
    e.preventDefault();
    choose(target);
    document.getElementById(prefix + "-tab-" + target)?.focus();
  }
  return (
    <article
      className={s.page}
      data-paused={paused}
      data-many={tabs.length > 3}
    >
      <h1 lang="en">{title}</h1>
      <div className={s.tabs} role="tablist" aria-label={filterLabel}>
        {tabs.map((tab, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            id={prefix + "-tab-" + i}
            aria-controls={prefix + "-panel-" + i}
            aria-selected={index === i}
            tabIndex={index === i ? 0 : -1}
            onKeyDown={keys}
            onClick={() => choose(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={s.layout}>
        <div className={s.illustration}>
          {tabs.map(({ image, alt, companion }, i) => (
            <div key={i} className={s.scene} aria-hidden={index !== i}>
              <img
                src={"./images/" + image + ".webp"}
                alt={alt || ""}
                decoding="async"
                fetchPriority={index === i ? "high" : "low"}
              />
              {companion && (
                <img src={"./images/" + companion + ".webp"} alt="" />
              )}
            </div>
          ))}
        </div>
        <div>
          {tabs.map((_, i) => (
            <div
              key={i}
              role="tabpanel"
              id={prefix + "-panel-" + i}
              aria-labelledby={prefix + "-tab-" + i}
              tabIndex={0}
              hidden={i !== index}
            >
              {i === index && children(i)}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
