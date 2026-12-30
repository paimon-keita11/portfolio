import { pages } from "./data/content";

const id = "G-TTW41CPFG6";
const base = "https://paimon-keita11.github.io/portfolio/";
const enabled =
  import.meta.env.PROD &&
  import.meta.env.MODE === "production" &&
  location.origin + location.pathname === base;
type EventName =
  | "dog_navigation_click"
  | "menu_navigation_click"
  | "social_link_click"
  | "article_click"
  | "work_detail_view"
  | "work_filter_change"
  | "certification_filter_change"
  | "language_change"
  | "theme_change"
  | "animation_toggle";
type GoogleWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
};
const google = window as GoogleWindow;
let current = "";
let context: Record<string, string> = {};
function send(...args: unknown[]) {
  try {
    google.gtag?.(...args);
  } catch {
    /* Extensions may block the tag. */
  }
}
function start() {
  google.dataLayer ??= [];
  google.gtag = function () {
    // gtag.js reads queued commands as Arguments objects.
    // eslint-disable-next-line prefer-rest-params
    google.dataLayer?.push(arguments);
  };
  // Disable automatic views before the Google tag initializes, including linked destinations.
  send("set", "send_page_view", false);
  send("js", new Date());
  send("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_path: "/portfolio/",
    ...context,
  });
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  script.onerror = () => {
    google.gtag = () => {};
  };
  document.head.append(script);
}
// Never use raw URLs, search terms, or arbitrary route segments in the payload.
export function view(page: string, title: string) {
  if (!enabled) return;
  const route =
    page === "Home"
      ? "/"
      : pages.includes(page) || page === "Privacy"
        ? "/" + page.toLowerCase()
        : "/404";
  const previous = current;
  current = route;
  let referrer = "";
  if (!previous && document.referrer) {
    try {
      const origin = new URL(document.referrer).origin;
      if (origin.startsWith("https://")) referrer = origin + "/";
    } catch {
      /* no usable origin */
    }
  }
  context = {
    page_title: title,
    page_location: base + "#" + route,
    page_referrer:
      previous === route
        ? context.page_referrer
        : previous
          ? base + "#" + previous
          : referrer,
  };
  try {
    if (!previous) start();
    send("set", context);
    if (previous !== route) send("event", "page_view", { ...context });
  } catch {
    /* Analytics is optional. */
  }
}
export function track(event: EventName, params: Record<string, string>) {
  if (enabled && current)
    send("event", event, { ...context, source_page: current, ...params });
}
export function navigation(target: string, dog?: string) {
  const destination = target === "Home" ? "/" : "/" + target.toLowerCase();
  if (destination === current) return;
  track(dog ? "dog_navigation_click" : "menu_navigation_click", {
    destination_page: destination,
    target_id: dog ?? target.toLowerCase(),
  });
}
