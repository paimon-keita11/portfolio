import { useLayoutEffect, useRef } from "react";
export function useAboutAnimation(paused: boolean) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || paused) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-active", isIntersecting);
          if (isIntersecting) target.setAttribute("data-seen", "");
          else if (!target.matches('[data-scene="field"]'))
            target.removeAttribute("data-seen");
        }
      },
      { rootMargin: "0px 0px -4%" },
    );
    root.querySelectorAll("[data-scene]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [paused]);
  return ref;
}
