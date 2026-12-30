import {
  Circle,
  BookOpen,
  Flag,
  GraduationCap,
  GitPullRequest,
  Globe,
} from "lucide-react";
import { roadmap } from "../data/content";
import { useLanguage } from "../data/language";
import catalog from "../components/Catalog.module.css";
import s from "./Todo.module.css";
const icons = [GraduationCap, BookOpen, Flag, GitPullRequest, Globe];
export default function Todo() {
  const { en } = useLanguage();
  const goals = roadmap.flatMap((group) => group.goals);
  const done = goals.filter((g) => g.done).length;
  return (
    <article className={catalog.page}>
      <h1>{en ? "Goals" : "目標"}</h1>
      <div className={s.layout}>
        <div className={s.intro}>
          <img
            className={s.dog}
            src="./images/about/experience-testing.webp"
            alt={
              en
                ? "Border Collie with a checklist"
                : "チェックリストとボーダーコリー"
            }
            width="760"
            height="760"
          />
          <h2>{en ? "Goals for 2027" : "2027年の目標"}</h2>
          <div className={s.progress}>
            <progress
              max={goals.length}
              value={done}
              aria-label={en ? "Goals reached" : "達成数"}
            />
            <span>
              {done} / {goals.length} {en ? "completed" : "達成"}
            </span>
          </div>
        </div>
        <div className={s.road}>
          {roadmap.map((group, i) => {
            const Icon = icons[i] ?? Circle;
            return (
              <section key={group.title[1]}>
                <h3>
                  <Icon aria-hidden size={22} />
                  {group.title[en ? 1 : 0]}
                </h3>
                <ul>
                  {group.goals.map((goal) => (
                    <li key={goal.en}>
                      {goal.done ? (
                        <img
                          src="./favicon.svg"
                          width="20"
                          alt={en ? "Completed" : "達成済み"}
                        />
                      ) : (
                        <Circle size={15} aria-label={en ? "Goal" : "目標"} />
                      )}
                      <span>{en ? goal.en : goal.ja}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
}
