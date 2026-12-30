import { useState, useEffect } from "react";
import { Cloud, CloudRain, CloudSnow, Sun, CloudOff } from "lucide-react";
import { forecastUrl, weatherEffect } from "../data/weather";
import { useLanguage } from "../data/language";
import s from "./Weather.module.css";
type State =
  | "off"
  | "loading"
  | "error"
  | "cloud"
  | NonNullable<ReturnType<typeof weatherEffect>>;
const icons = {
  off: Cloud,
  loading: Cloud,
  error: CloudOff,
  cloud: Cloud,
  sun: Sun,
  rain: CloudRain,
  snow: CloudSnow,
};
const labels = {
  off: [
    "現在地の天気を表示（概略位置をOpen-Meteoに送信）",
    "Show local weather (share approximate location with Open-Meteo)",
  ],
  loading: ["天気を取得中", "Checking weather"],
  error: ["天気を取得できません。再試行", "Weather unavailable. Retry"],
  cloud: ["演出なし", "No effect"],
  rain: ["雨", "Rain"],
  snow: ["雪", "Snow"],
  sun: ["晴れ", "Clear"],
};
export function Weather({ paused }: { paused: boolean }) {
  const { en } = useLanguage();
  const [state, set] = useState<State>("off");
  const active = state !== "off" && state !== "error";
  useEffect(() => {
    if (!active) return;
    let stopped = false;
    const controller = new AbortController();
    let timer: number | undefined;
    const fail = () => {
      if (!stopped) set("error");
    };
    function refresh() {
      if (stopped) return;
      if (document.hidden) {
        document.addEventListener("visibilitychange", refresh, { once: true });
        return;
      }
      if (!navigator.geolocation) return fail();
      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          if (stopped) return;
          const timeout = window.setTimeout(() => controller.abort(), 10000);
          try {
            const response = await fetch(forecastUrl(coords), {
              signal: controller.signal,
              referrerPolicy: "no-referrer",
            });
            if (!response.ok) throw Error();
            const code = (await response.json()).current?.weather_code;
            if (typeof code !== "number") throw Error();
            if (stopped) return;
            set(weatherEffect(code) ?? "cloud");
            timer = window.setTimeout(refresh, 30 * 60 * 1000);
          } catch {
            fail();
          } finally {
            clearTimeout(timeout);
          }
        },
        fail,
        { timeout: 12000, maximumAge: 900000, enableHighAccuracy: false },
      );
    }
    refresh();
    return () => {
      stopped = true;
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [active]);
  const Icon = icons[state];
  const label =
    labels[state][en ? 1 : 0] +
    (active ? (en ? " · Turn off weather" : "・天気表示をオフ") : "");
  return (
    <>
      <button
        type="button"
        className={s.toggle}
        aria-pressed={active}
        aria-label={label}
        title={label}
        onClick={() => set(active ? "off" : "loading")}
      >
        <Icon size={17} />
      </button>
      <span className={s.status} role="status">
        {state === "off" ? "" : label}
      </span>
      {!paused && (state === "sun" || state === "rain" || state === "snow") && (
        <div aria-hidden className={s.sky} data-weather={state}>
          {Array.from(
            { length: state === "sun" ? 12 : state === "rain" ? 52 : 36 },
            (_, i) => (
              <span
                key={state + i}
                style={{
                  left: ((i * 61.803) % 100) + "%",
                  animationDelay: -((i * 2.789) % 14) + "s",
                  animationDuration:
                    (state === "rain"
                      ? 1.3 + (i % 6) * 0.15
                      : state === "sun"
                        ? 5 + (i % 5)
                        : 9 + (i % 7)) + "s",
                  ...(state === "sun" ? { top: ((i * 43) % 100) + "%" } : {}),
                }}
              />
            ),
          )}
        </div>
      )}
    </>
  );
}
