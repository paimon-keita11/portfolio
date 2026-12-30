import { ArrowUpRight } from "lucide-react";
import github from "devicon/icons/github/github-original.svg";
import linkedin from "devicon/icons/linkedin/linkedin-original.svg";
import x from "devicon/icons/twitter/twitter-original.svg";
import { contactLinks } from "../data/content";
import { useLanguage } from "../data/language";
import catalog from "../components/Catalog.module.css";
import s from "./Contact.module.css";

const icons: Record<string, string> = {
  GitHub: github,
  LinkedIn: linkedin,
  X: x,
};
export function Brand({ name }: { name: string }) {
  if (name === "Instagram")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={s.instagram}
      >
        <rect x="2" y="2" width="20" height="20" rx="6" />
        <circle cx="12" cy="12" r="4.6" />
        <circle cx="18" cy="6.3" r="1.2" stroke="none" fill="currentColor" />
      </svg>
    );
  if (icons[name])
    return (
      <img
        src={icons[name]}
        alt=""
        className={name === "LinkedIn" ? undefined : s.mono}
      />
    );
  return <b>{name[0]}</b>;
}
export default function Contact() {
  const { en } = useLanguage();
  return (
    <article className={catalog.page}>
      <h1 lang="en">Contact</h1>
      <p className={s.intro}>
        {en
          ? "Feel free to reach out on social media."
          : "SNSからお気軽にご連絡ください。"}
      </p>
      <div className={s.layout}>
        <img
          className={s.dog}
          width="820"
          height="820"
          src="./images/dogs/contact.webp"
          alt={
            en
              ? "A black Shiba and a cream dog with a letter"
              : "手紙を前に並んだ黒柴と白茶の犬"
          }
        />
        <ul className={s.list}>
          {Object.entries(contactLinks).map(([name, url]) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <span className={s.brand} aria-hidden>
                  <Brand name={name} />
                </span>
                <strong>{name}</strong>
                <small>
                  {name === "LinkedIn"
                    ? en
                      ? "Profile"
                      : "プロフィール"
                    : "@" + new URL(url).pathname.split("/")[1]}
                </small>
                <ArrowUpRight aria-hidden size={19} />
                <span className={s.reader}>
                  {en ? "Opens in a new tab" : "新しいタブで開きます"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
