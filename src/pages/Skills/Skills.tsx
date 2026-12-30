import { useState, useRef, useEffect } from "react";
import {
  GitBranch,
  ShieldCheck,
  LockKeyhole,
  Database,
  X,
  ChevronRight,
} from "lucide-react";
import { groups, skills, type Skill } from "../../data/skills";
import { logos } from "../../data/logos";
import { useLanguage } from "../../data/language";
import s from "../../components/Catalog.module.css";
import { Catalog } from "../../components/Catalog";
function Icon({ icon }: { icon: string }) {
  const Symbol =
    (
      {
        tfs: GitBranch,
        shield: ShieldCheck,
        lock: LockKeyhole,
      } as Record<string, typeof Database>
    )[icon] || Database;
  return logos[icon] ? (
    <img className={s.logo} src={logos[icon]} alt="" />
  ) : (
    <Symbol className={s.logo} aria-hidden />
  );
}
export default function SkillsPage({ paused }: { paused: boolean }) {
  const { en } = useLanguage(),
    l = en ? 1 : 0;
  const [selected, select] = useState<Skill | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const name = (skill: Skill) =>
    en && skill.icon === "code" ? "Secure coding" : skill.name;

  useEffect(() => {
    if (!selected) return;
    const el = dialog.current!;
    el.showModal();
    return () => {
      el.close();
      trigger.current?.focus({ preventScroll: true });
    };
  }, [selected]);
  return (
    <>
      <Catalog
        title="Skills"
        paused={paused}
        filterLabel={en ? "Experience type" : "使用区分"}
        tabs={[
          {
            label: en ? "Professional experience" : "実務経験",
            image: "skills/skills-work",
            alt: en ? "Shiba with a laptop" : "ノートPCと水色のバンダナの柴犬",
          },
        ]}
      >
        {() => {
          return Object.entries(groups).map(([id, titles]) => {
            const list = skills.filter((x) => x.category === id);
            return (
              list.length > 0 && (
                <section key={id} className={s.category}>
                  <h2>{titles[l]}</h2>
                  <div className={s.items}>
                    {list.map((item) => (
                      <button
                        key={item.id}
                        aria-haspopup="dialog"
                        onClick={(e) => {
                          trigger.current = e.currentTarget;
                          select(item);
                        }}
                      >
                        <Icon icon={item.icon} />
                        <span>{name(item)}</span>
                        <ChevronRight size={14} aria-hidden />
                      </button>
                    ))}
                  </div>
                </section>
              )
            );
          });
        }}
      </Catalog>
      <dialog
        ref={dialog}
        aria-labelledby="skill-name"
        className={s.modal}
        onClose={() => select(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            e.preventDefault();
            dialog.current?.querySelector("button")?.focus();
          }
        }}
      >
        {selected && (
          <div className={s.inside}>
            <button
              aria-label={en ? "Close" : "閉じる"}
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
            <h2 id="skill-name">
              <Icon icon={selected.icon} />
              {name(selected)}
            </h2>
            <section>
              <h3 className={s.work}>
                {en ? "Professional experience" : "実務経験"}
              </h3>
              <ul>
                {selected.workDetails.map((pair) => (
                  <li key={pair[0]}>{pair[l]}</li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </dialog>
    </>
  );
}
