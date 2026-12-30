import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../data/language";
import { stories, experience, artwork } from "../../data/about";
import { useAboutAnimation } from "../../hooks/useAboutAnimation";
import s from "./About.module.css";

function PawTrail({ reverse }: { reverse: boolean }) {
  return (
    <div className={s.trail} data-scene="" aria-hidden="true">
      <svg viewBox="0 0 440 140" className={reverse ? s.reverse : undefined}>
        {[
          [24, 16, 116],
          [78, 55, 105],
          [135, 48, 98],
          [196, 84, 103],
          [259, 75, 97],
          [318, 108, 110],
          [374, 101, 106],
          [416, 129, 122],
        ].map(([x, y, r], i) => (
          <g transform={`translate(${x} ${y}) rotate(${r})`} key={x}>
            <image
              href="./favicon.svg"
              x="-10"
              y="-10"
              width="20"
              height="20"
              style={{ animationDelay: i * 0.16 + "s" }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function AboutPage({ paused }: { paused: boolean }) {
  const { en } = useLanguage();
  const lang = en ? "en" : "ja";
  const ref = useAboutAnimation(paused);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const pages = Array.from(
      ref.current!.querySelectorAll<HTMLElement>("[data-sheet]"),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      setCurrent(
        pages.reduce(
          (n, el, i) =>
            el.getBoundingClientRect().top <= innerHeight * 0.48 ? i : n,
          0,
        ),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
  return (
    <article ref={ref} className={s.book} data-motion={!paused}>
      <div
        className={s.dots}
        role="group"
        aria-label={en ? "Sections" : "セクション"}
      >
        {[...stories.map((x) => x.title), "Experience"].map((name, i) => (
          <button
            key={name}
            aria-label={name}
            aria-current={i === current ? "step" : undefined}
            onClick={() => {
              const sheet =
                ref.current!.querySelectorAll<HTMLElement>("[data-sheet]")[i];
              sheet.focus({ preventScroll: true });
              sheet.scrollIntoView({ behavior: paused ? "instant" : "smooth" });
            }}
          >
            <span>{name}</span>
          </button>
        ))}
      </div>
      {stories.map(({ id, title, alt, ...text }, i) => (
        <div key={id} tabIndex={-1} data-sheet="" className={s.sheet}>
          {!i && <h1 lang="en">ABOUT ME</h1>}
          <section className={s.story} data-scene={id} data-flip={i % 2 === 1}>
            <h2 lang="en">{title}</h2>
            <div className={s.picture}>
              <img
                alt={alt[en ? 1 : 0]}
                src={artwork("about-" + id)}
                loading={i ? "lazy" : "eager"}
                fetchPriority={i ? "auto" : "high"}
                decoding="async"
              />
              <div
                className={s.details}
                style={
                  {
                    "--paint": "url(" + artwork("about-" + id) + ")",
                  } as CSSProperties
                }
                aria-hidden="true"
              >
                {(id === "build" || id === "read") && (
                  <span className={s.steam}>
                    <i />
                    <i />
                  </span>
                )}
                {id === "read" && <span className={s.sleep}>z Z</span>}
                {id === "build" && <span className={s.blink} />}
                {id === "play" && <span className={s.leaf} />}
                {id === "learn" && (
                  <>
                    <span className={s.cloud} />
                    <span className={s.lock} />
                    <span className={s.tilt} />
                  </>
                )}
                {id === "play" && <span className={s.tail} />}
                {id === "read" && <span className={s.breathe} />}
              </div>
            </div>
            <div className={s.copy}>
              {text[lang].map((p) => (
                <p key={p}>
                  {en
                    ? p
                    : p
                        .split("|")
                        .map((phrase) => <span key={phrase}>{phrase}</span>)}
                </p>
              ))}
            </div>
          </section>
          <PawTrail reverse={i % 2 === 1} />
        </div>
      ))}
      <section tabIndex={-1} data-sheet="" className={s.experience}>
        <h2 lang="en">Experience</h2>
        <p>{en ? "Professional experience" : "これまでの業務経験"}</p>
        <div className={s.fields}>
          {experience.map((item) => {
            const [title, body, alt, ...details] = item[lang];
            return (
              <section key={item.id} data-scene="field">
                <img
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="600"
                  src={item.id === "part-time" ? "./images/dogs/cream.webp" : artwork("experience-" + item.id)}
                  alt={alt}
                />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <ul>
                    {details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </section>
      <div className={s.next} lang="en">
        {["Skills", "Works"].map((p) => (
          <Link key={p} to={"/" + p.toLowerCase()}>
            View {p}
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
    </article>
  );
}
