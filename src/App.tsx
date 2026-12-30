import { navigation, track, view } from "./analytics";
import Privacy from "./pages/Privacy";
import Lost from "./pages/Lost";
import Todo from "./pages/Todo";
import Contact, { Brand } from "./pages/Contact";
import SkillsPage from "./pages/Skills/Skills";
import AboutPage from "./pages/About/About";
import { Weather } from "./components/Weather";
import {
  useState,
  useLayoutEffect,
  useEffect,
  useRef,
  type MouseEvent,
} from "react";
import { Link, NavLink, useLocation, Route, Routes } from "react-router-dom";
import { Moon, Sun, Menu, X, Play, Pause, ChevronUp } from "lucide-react";
import gsap from "gsap";
import { name, pages, contactLinks, dogs, destinations } from "./data/content";
import { Works, Certifications, Articles } from "./pages/Content";
import { Dog } from "./components/Dog";
import s from "./styles/site.module.css";
import { Language, useLanguage } from "./data/language";
const scheme = matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;
const media = matchMedia("(prefers-reduced-motion: reduce)");
const paw = <img src="./favicon.svg" width="32" alt="" />;
function Links() {
  return (
    <div className={s.links}>
      {Object.entries(contactLinks).map(([label, url]) => (
        <a
          onClick={() => track("social_link_click", { social_network: label })}
          key={label}
          href={url}
          aria-label={label}
          title={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Brand name={label} />
        </a>
      ))}
    </div>
  );
}
function Role({ paused }: { paused: boolean }) {
  const { roles } = useLanguage();
  const [i, set] = useState(0);
  const rotated = useRef(false);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (!document.hidden && scrollY < innerHeight) {
        rotated.current = true;
        set((i) => (i + 1) % roles.length);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <div className={s.role}>
      <span
        key={i}
        style={!rotated.current || paused ? { animation: "none" } : undefined}
      >
        {roles[i]}
      </span>
    </div>
  );
}
function Home({ paused }: { paused: boolean }) {
  const { specialty } = useLanguage();

  return (
    <section className={s.hero}>
      <div className={s.pack}>
        {dogs.map((dog, i) => (
          <Dog key={dog} index={i} />
        ))}
      </div>
      <div className={s.identity}>
        <Role paused={paused} />
        <h1>{name}</h1>
        <div className={s.specialty}>
          {specialty.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <Links />
      </div>
    </section>
  );
}

export default function App() {
  const [en, setEn] = useState(root.lang === "en");
  return (
    <Language.Provider value={en}>
      <Site
        changeLanguage={() => {
          root.lang = localStorage.language = en ? "ja" : "en";
          setEn(!en);
        }}
      />
    </Language.Provider>
  );
}
function Site({ changeLanguage }: { changeLanguage: () => void }) {
  const prints = useRef<HTMLDivElement>(null);
  function leavePrint(event: MouseEvent<HTMLDivElement>) {
    const layer = prints.current;
    if (paused || !layer || !event.detail || event.button !== 0) return;
    if (
      event.target instanceof Element &&
      event.target.closest(
        "input, textarea, select, [contenteditable], :disabled",
      )
    )
      return;
    const print = document.createElement("span");
    print.style.left = event.clientX + "px";
    print.style.top = event.clientY + "px";
    layer.append(print);
    const animation = print.animate(
      [
        { opacity: 0.9, transform: "scale(.5)" },
        { opacity: 1, transform: "translateY(-5px) scale(1.1)", offset: 0.3 },
        { opacity: 0, transform: "translateY(-32px) scale(.9)" },
      ],
      { duration: 660, easing: "ease-out" },
    );
    animation.onfinish = animation.oncancel = () => print.remove();
  }
  const { en, label } = useLanguage();
  const [dark, setDark] = useState(root.dataset.theme === "dark");
  useEffect(() => {
    const sync = () => {
      if (!localStorage.theme) {
        setDark(scheme.matches);
        root.dataset.theme = scheme.matches ? "dark" : "light";
      }
    };
    scheme.addEventListener("change", sync);
    return () => scheme.removeEventListener("change", sync);
  }, []);

  const { pathname } = useLocation();
  const [menu, toggle] = useState(false),
    [paused, pause] = useState(media.matches || localStorage.motion === "off");
  const menuButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (menu)
      document.querySelector<HTMLAnchorElement>("header nav a")?.focus();
  }, [menu]);
  const path = pathname.toLowerCase().replace(/\/+$/, "");
  const page =
    path === "/privacy"
      ? "Privacy"
      : path
        ? (pages.slice(1).find((p) => "/" + p.toLowerCase() === path) ?? "404")
        : "Home";
  useEffect(() => {
    const change = () => pause(media.matches || localStorage.motion === "off");
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useLayoutEffect(() => {
    const title = label(page);
    document.title = title + " | " + name;
    const description = document.querySelector('meta[name="description"]');
    if (description)
      description.setAttribute(
        "content",
        title +
          " · " +
          (en
            ? "KEITA’s portfolio of web development, cloud, security and technical writing."
            : "KEITAのWeb開発、クラウド、セキュリティに関する経験と技術活動を紹介します。"),
      );
    view(page, title);
  }, [page, en]);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    toggle(false);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [pathname]);
  useLayoutEffect(() => {
    const fonts = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          root.dataset.bodyFont = "ready";
          fonts.disconnect();
        }
      },
      { rootMargin: "0px 0px -1px" },
    );
    document
      .querySelectorAll("." + s.content)
      .forEach((el) => fonts.observe(el));
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        target.toggleAttribute("data-hidden", !isIntersecting);
        if (!isIntersecting || paused) return;
        if (target.hasAttribute("data-count")) {
          const n = Number(target.getAttribute("data-count")),
            obj = { v: 0 };
          gsap.to(obj, {
            v: n,
            duration: 1.2,
            onUpdate: () =>
              (target.textContent = Math.round(obj.v).toLocaleString()),
          });
        } else if (target.hasAttribute("data-reveal"))
          gsap.fromTo(
            target,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6 },
          );
        else return;
        observer.unobserve(target);
      }),
    );
    document
      .querySelectorAll(
        "[data-count],[data-reveal],section:first-child,[data-dog],footer",
      )
      .forEach((el) => observer.observe(el));
    const ctx = gsap.context(() => {
      if (paused) return;
      if (page === "Home")
        gsap
          .timeline()
          .from("." + s.bg + ",." + s.plants, { opacity: 0, duration: 0.75 })
          .from(
            "[data-dog]",
            {
              opacity: 0,
              y: 18,
              duration: 0.55,
              stagger: 0.13,
              clearProps: "all",
            },
            0.25,
          );
      else
        gsap.from("main", {
          opacity: 0,
          y: page === "About" ? 0 : 14,
          duration: 0.55,
          clearProps: "transform,opacity",
        });
    });
    return () => {
      fonts.disconnect();
      observer.disconnect();
      ctx.revert();
      gsap.globalTimeline.clear();
      document
        .querySelectorAll("[data-count]")
        .forEach(
          (el) =>
            (el.textContent = Number(
              el.getAttribute("data-count"),
            ).toLocaleString()),
        );
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => el.removeAttribute("style"));
    };
  }, [page, paused]);
  return (
    <div
      data-page={page}
      className={paused ? s.paused : ""}
      onClickCapture={leavePrint}
    >
      {!paused && <div ref={prints} className={s.prints} aria-hidden="true" />}
      <div className={s.plants} aria-hidden="true" />
      <div className={s.bg} aria-hidden>
        <i>{paw}</i>
        <i>{paw}</i>
        <i>{paw}</i>
        <i>{paw}</i>
      </div>
      <header
        onKeyDown={(e) => {
          if (menu && e.key === "Escape") {
            toggle(false);
            menuButton.current?.focus();
          }
        }}
      >
        <Link
          to="/"
          aria-label={label("Home")}
          onClick={() => {
            navigation("Home");
            toggle(false);
          }}
        >
          {paw}
        </Link>
        <nav className={menu ? s.open : ""}>
          {pages.map((p, i) => (
            <NavLink
              onClick={() => {
                navigation(p);
                toggle(false);
                window.scrollTo(0, 0);
              }}
              key={p}
              to={i ? "/" + p.toLowerCase() : "/"}
            >
              {label(p)}
            </NavLink>
          ))}
        </nav>
        <div className={s.settings}>
          <button
            id="language"
            lang={en ? "ja" : "en"}
            aria-label={en ? "日本語に切り替え" : "Switch to English"}
            onClick={() => {
              track("language_change", { selected_language: en ? "ja" : "en" });
              changeLanguage();
            }}
          >
            {en ? "日本語" : "EN"}
          </button>
          <button
            id="theme"
            aria-label={
              en
                ? dark
                  ? "Light mode"
                  : "Dark mode"
                : dark
                  ? "ライトモード"
                  : "ダークモード"
            }
            onClick={() => {
              root.dataset.theme = localStorage.theme = dark ? "light" : "dark";
              track("theme_change", { theme: dark ? "light" : "dark" });
              setDark(!dark);
            }}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <button
          ref={menuButton}
          className={s.menu}
          aria-label={en ? "Menu" : "メニュー"}
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main tabIndex={-1} key={pathname}>
        <Routes>
          <Route path="/" element={<Home paused={paused} />} />
          <Route path="/about" element={<AboutPage paused={paused} />} />
          <Route path="/skills" element={<SkillsPage paused={paused} />} />
          <Route path="/works" element={<Works paused={paused} />} />
          <Route
            path="/certifications"
            element={<Certifications paused={paused} />}
          />
          <Route path="/todo" element={<Todo />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/articles"
            element={
              <article className={s.content}>
                <div className={s.heading}>
                  <h1>{label("Articles")}</h1>
                  <Dog index={destinations.indexOf("Articles")} />
                </div>
                <Articles />
              </article>
            }
          />
          <Route path="*" element={<Lost />} />
        </Routes>
        <div aria-hidden className={s.trail}>
          {paw}
          {paw}
          {paw}
        </div>
      </main>
      {pathname === "/" ? (
        <>
          <Link className={s.privacy} to="/privacy">
            {en ? "Privacy" : "プライバシー"}
          </Link>
          <small className={s.credit}>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open-Meteo
            </a>{" "}
            ·{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY 4.0
            </a>
          </small>
        </>
      ) : (
        <footer>
          <img
            loading="lazy"
            width="115"
            height="115"
            src="./images/dogs/small/sleep.webp"
            alt={en ? "Sleeping Shiba" : "眠る柴犬"}
          />
          © {name} ·{" "}
          <Link to="/privacy">
            {en ? "Privacy Policy" : "プライバシーポリシー"}
          </Link>
          <div>
            <small>
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {en
                  ? "Weather data by Open-Meteo"
                  : "気象データ提供 Open-Meteo"}
              </a>{" "}
              ·{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 4.0
              </a>
            </small>
          </div>
          <button
            aria-label={en ? "Back to top" : "ページ上部へ"}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: paused ? "instant" : "smooth",
              })
            }
          >
            <ChevronUp />
            {paw}
          </button>
        </footer>
      )}
      <img className={s.peek} alt="" src="./images/dogs/small/shiba.webp" />
      <button
        className={s.pause}
        aria-label={
          en
            ? paused
              ? "Play animations"
              : "Pause animations"
            : paused
              ? "アニメーション再生"
              : "アニメーション停止"
        }
        onClick={() => {
          localStorage.motion = paused ? "on" : "off";
          track("animation_toggle", {
            animation_state: paused ? "playing" : "paused",
          });
          pause(!paused);
        }}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
      <Weather paused={paused} />
      <div className={s.frame} />
    </div>
  );
}
