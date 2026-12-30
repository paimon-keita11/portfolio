import { Link } from "react-router-dom";
import { useLanguage } from "../data/language";
import s from "./Lost.module.css";
export default function Lost() {
  const { en } = useLanguage();
  return (
    <article className={s.lost}>
      <img
        src="./images/dogs/lost.webp"
        alt={en ? "A Shiba at a crossroads" : "道しるべの前で首をかしげる柴犬"}
      />
      <div>
        <h1>404</h1>
        <h2>{en ? "We took a wrong turn." : "ちょっと道に迷ったみたい。"}</h2>
        <p>
          {en
            ? "I can’t find that page, but I know the way home."
            : "お探しのページは見つかりませんでした。"}
        </p>
        <Link to="/" replace>
          <img src="./favicon.svg" width="22" alt="" />
          {en ? "Follow me home" : "一緒にホームへ戻る"}
        </Link>
      </div>
    </article>
  );
}
