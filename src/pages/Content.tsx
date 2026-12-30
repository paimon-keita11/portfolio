import { track } from "../analytics";
import { useState, useRef, useEffect, useMemo } from "react";
import {
  ArrowUpRight,
  Heart,
  Award,
  ChevronRight,
  FolderOpen,
  GitMerge,
  Flag,
  X,
} from "lucide-react";
import {
  categories,
  works,
  certificates,
  annual,
  period,
  social,
  type Work,
} from "../data/content";
import { useLanguage } from "../data/language";
import { filter, type Article } from "../data/filter";

import { Catalog } from "../components/Catalog";
import styles from "../components/Catalog.module.css";
import s from "../styles/site.module.css";

const illustrations: Record<string, string> = {
  "Web Applications": "skills/skills-work",
  "OSS Contributions": "about/experience-testing",
  Hackathon: "skills/skills-all",
  Security: "about/experience-security",
  Other: "dogs/samoyed",
  AWS: "about/experience-infrastructure",
  Microsoft: "skills/skills-personal",
  Linux: "about/about-learn",
  Programming: "skills/skills-work",
};
export function Works({ paused }: { paused: boolean }) {
  const { en, label } = useLanguage();
  const [item, select] = useState<Work>();
  const dialog = useRef<HTMLDialogElement>(null);
  const choices = [
    "All",
    ...categories.filter((category) =>
      works.some((w) => w.category === category),
    ),
  ];
  return (
    <>
      <Catalog
        title="Works"
        onChange={(i) => track("work_filter_change", { category: choices[i] })}
        paused={paused}
        filterLabel={en ? "Project category" : "制作物の分野"}
        tabs={choices.map((k) => ({
          label: label(k),
          image: illustrations[k] ?? "dogs/golden",
        }))}
      >
        {(index) => {
          const cat = choices[index];
          const items = works.filter(
            (w) => cat === "All" || w.category === cat,
          );
          if (!items.length)
            return (
              <section className={styles.empty}>
                <FolderOpen size={34} strokeWidth={1.4} aria-hidden />
                <p role="status">
                  {en
                    ? cat === "All"
                      ? "No projects published yet."
                      : "No projects published in " + cat + " yet."
                    : (cat === "All" ? "現在、" : label(cat) + "には、") +
                      "掲載中の制作物はありません。"}
                </p>
                <a href={social.GitHub}>
                  GitHub <ArrowUpRight size={16} />
                </a>
              </section>
            );
          return categories.map((category) => {
            const list = items.filter((w) => w.category === category);
            return (
              list.length > 0 && (
                <section key={category} className={styles.category}>
                  <h2>
                    {label(category)}
                    {category === "Security" &&
                      (en ? " · CTF participation" : "・CTF参加")}
                  </h2>
                  {list.map((w) => (
                    <button
                      className={styles.project}
                      key={w.title}
                      aria-haspopup="dialog"
                      onClick={() => {
                        select(w);
                        dialog.current?.showModal();
                        if (dialog.current?.open)
                          track("work_detail_view", {
                            target_id: w.title,
                            category: w.category,
                          });
                      }}
                    >
                      {w.thumbnail && <img alt="" src={w.thumbnail} />}{" "}
                      {w.proof ? (
                        <Flag aria-hidden size={22} />
                      ) : w.merged ? (
                        <GitMerge aria-hidden size={22} />
                      ) : null}
                      <span className={styles.projectName}>
                        <strong>{w.title}</strong>
                        <small>
                          {w.date?.replaceAll("-", ".")}
                          {w.date && (w.merged || w.proof) && " · "}
                          {w.merged
                            ? en
                              ? "Merged"
                              : "マージ済み"
                            : w.proof
                              ? en
                                ? "Participation certificate"
                                : "参加証"
                              : ""}
                        </small>
                      </span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </section>
              )
            );
          });
        }}
      </Catalog>
      <dialog
        ref={dialog}
        className={styles.modal}
        data-proof={Boolean(item?.proof)}
        aria-label={en ? "Project details" : "制作物詳細"}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.inside}>
          <button
            onClick={() => dialog.current?.close()}
            aria-label={en ? "Close" : "閉じる"}
          >
            <X size={20} />
          </button>
          {item && (
            <>
              <h2>{item.title}</h2>
              {item.date && (
                <small>
                  {item.date} ·{" "}
                  {item.merged
                    ? en
                      ? "Merged"
                      : "マージ済み"
                    : en
                      ? "CTF participation"
                      : "CTF参加"}
                </small>
              )}
              <p>{en ? (item.summaryEn ?? item.summary) : item.summary}</p>
              {item.proof && (
                <>
                  <a
                    href={item.proof}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className={styles.proof}
                      src={item.proof}
                      alt={
                        item.title +
                        (en ? " participation certificate" : " 参加証")
                      }
                    />
                    {en ? "Open full size" : "参加証を拡大"} ↗
                  </a>
                  <small className={styles.note}>
                    {en
                      ? "Personal identifiers have been removed."
                      : "個人情報と識別番号は非表示にしています。"}
                  </small>
                </>
              )}
              {!item.proof && (
                <>
                  <p>{item.tech.join(" / ")}</p>
                  <p>
                    {en ? "Role · " : "担当　"}
                    {en ? (item.roleEn ?? item.role) : item.role}
                  </p>
                </>
              )}
              {Object.entries({
                [item.merged ? "GitHub PR" : "GitHub"]: item.github,
                [en ? "Article" : "記事"]: item.article,
                [en ? "Website" : "サイト"]: item.url,
              }).map(
                ([text, url]) =>
                  url && (
                    <a href={url} key={text}>
                      {text} ↗　
                    </a>
                  ),
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
export function Certifications({ paused }: { paused: boolean }) {
  const { en, label } = useLanguage();
  const groups = Object.entries(certificates).filter(([, list]) => list.length);
  const total = groups.reduce((sum, [, list]) => sum + list.length, 0);
  return (
    <Catalog
      title="Certifications"
      onChange={(i) =>
        track("certification_filter_change", {
          category: i ? groups[i - 1][0] : "All",
        })
      }
      paused={paused}
      filterLabel={en ? "Certification category" : "資格の分野"}
      tabs={[
        {
          label: label("All"),
          image: "dogs/black-shiba",
          companion: "dogs/cream",
          alt: en ? "Black Shiba and cream dog" : "黒柴と白茶の犬",
        },
        ...groups.map(([name]) => ({
          label: label(name),
          image: illustrations[name] ?? "dogs/cream",
        })),
      ]}
    >
      {(index) => (
        <>
          <small className={styles.summary} role="status">
            {index
              ? en
                ? groups[index - 1][1].length +
                  " of " +
                  total +
                  " certifications"
                : "全" + total + "件中 " + groups[index - 1][1].length + "件"
              : en
                ? total +
                  " certifications across " +
                  groups.length +
                  " categories"
                : groups.length + "分野・全" + total + "件"}
          </small>
          {(index ? [groups[index - 1]] : groups).map(([name, list]) => (
            <section key={name} className={styles.category}>
              <h2>
                {label(name)}
                <span className={styles.count}>{list.length}</span>
              </h2>
              <ul className={styles.credentials}>
                {list.map((c) => (
                  <li key={c.title}>
                    {c.badge ? (
                      <img width="42" src={c.badge} alt="" />
                    ) : (
                      <Award size={23} strokeWidth={1.6} aria-hidden />
                    )}
                    <div>
                      {c.url ? (
                        <a href={c.url}>{label(c.title)} ↗</a>
                      ) : (
                        label(c.title)
                      )}
                      {(c.issuer || c.date || c.expiry) && (
                        <small>
                          {c.issuer} {c.date}{" "}
                          {c.expiry &&
                            (en ? "Expires " : "有効期限 ") + c.expiry}
                        </small>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </Catalog>
  );
}
export function Articles() {
  const { en, label, award } = useLanguage();
  const [data, setData] = useState<Article[]>([]);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    import("../data/articles.json")
      .then(({ default: articles }) => {
        if (active) {
          setData(articles);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);
  const tags = useMemo(
    () => Array.from(new Set(data.flatMap((a) => a.tags))).sort(),
    [data],
  );
  const [q, search] = useState(""),
    [tag, choose] = useState(""),
    [sort, order] = useState("date"),
    [page, go] = useState(0);
  const items = useMemo(() => filter(data, q, tag, sort), [data, q, tag, sort]),
    count = Math.ceil(items.length / 8);
  const change = (step: number) => {
    go(page + step);
    document.querySelector("form")?.scrollIntoView();
  };
  return (
    <>
      <a
        onClick={() => track("social_link_click", { social_network: "Qiita" })}
        href={social.Qiita}
      >
        Qiita ↗
      </a>
      　{period}
      <div className={s.stats}>
        {Object.entries(annual).map(([key, n]) => (
          <div key={key}>
            <b>
              {key === "Contribution" && "+"}
              <span data-count={n}>{n.toLocaleString()}</span>
            </b>
            {label(key)}
          </div>
        ))}
      </div>
      <p>{award}</p>
      <h2>
        {en ? "Published articles" : "公開記事"}{" "}
        <small>
          {status === "ready" &&
            (en
              ? data.length + " at last update"
              : "取得時点の累計 " + data.length + " 件")}
        </small>
      </h2>
      <form
        className={s.flex}
        onSubmit={(e) => e.preventDefault()}
        onChange={() => go(0)}
      >
        <input
          type="search"
          placeholder={en ? "Search articles" : "キーワード検索"}
          aria-label={en ? "Search articles" : "キーワード検索"}
          value={q}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label={en ? "Tag" : "タグ"}
          value={tag}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">{en ? "All tags" : "すべてのタグ"}</option>
          {tags.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          aria-label={en ? "Sort by" : "並び順"}
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option value="date">{en ? "Newest first" : "新着順"}</option>
          <option value="likes">{en ? "Most liked" : "いいね順"}</option>
        </select>
      </form>
      {status === "loading" && <p>{en ? "Loading…" : "読み込み中…"}</p>}
      {status === "error" && (
        <p>
          {en
            ? "Could not load articles. Please visit Qiita."
            : "記事を読み込めませんでした。Qiitaでご覧ください。"}
        </p>
      )}
      {status === "ready" && !items.length && (
        <p>{en ? "No matching articles." : "該当する記事はありません。"}</p>
      )}
      {items.slice(page * 8, page * 8 + 8).map((a) => (
        <a
          onClick={() =>
            track("article_click", {
              target_id: a.url.match(/items\/([a-f0-9]+)/)?.[1] ?? "qiita",
            })
          }
          key={a.url}
          href={a.url}
          className={s.row}
        >
          <small>
            {a.date.slice(0, 10)}　<Heart size={14} /> {a.likes}
          </small>
          <strong>
            <span lang="ja">{a.title}</span> <ArrowUpRight size={16} />
          </strong>
          <small>{a.tags.map((t) => "#" + t).join("　")}</small>
        </a>
      ))}
      {count > 0 && (
        <div className={s.flex}>
          <button disabled={!page} onClick={() => change(-1)}>
            {en ? "Previous" : "前へ"}
          </button>
          {page + 1} / {count}
          <button disabled={page + 1 >= count} onClick={() => change(1)}>
            {en ? "Next" : "次へ"}
          </button>
        </div>
      )}
    </>
  );
}
