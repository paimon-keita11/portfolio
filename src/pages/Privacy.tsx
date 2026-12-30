import { Link } from "react-router-dom";
import { useLanguage } from "../data/language";
import s from "./Privacy.module.css";
export default function Privacy() {
  const { en } = useLanguage();
  return (
    <article className={s.policy}>
      <h1>{en ? "Privacy Policy" : "プライバシーポリシー"}</h1>
      <p>
        {en
          ? "KEITA runs this portfolio. It currently uses no Google Analytics or advertising cookies."
          : "このサイトはKEITAが運営する個人ポートフォリオです。現在、Google Analyticsや広告用Cookieは使用していません。"}
      </p>
      <h2>{en ? "Display preferences" : "表示設定の保存"}</h2>
      <p>
        {en
          ? "Language, theme and motion preferences stay in your browser’s local storage until you change them or clear site data."
          : "言語、テーマ、アニメーションの設定は、お使いのブラウザのローカルストレージに保存します。設定を変更するか、ブラウザでサイトデータを削除するまで保持されます。"}
      </p>
      <h2>{en ? "Optional local weather" : "現在地の天気表示"}</h2>
      <p>
        {en
          ? "Weather is off by default. When you turn it on and allow location access, your browser sends latitude and longitude rounded to one decimal place to Open-Meteo to get local weather. The provider also receives your IP address. While active, the feature refreshes about every 30 minutes when the page is visible. This site does not store your coordinates."
          : "天気表示は初期状態ではオフです。天気ボタンを押して位置情報の利用を許可した場合に、現在の天気を取得するため、緯度と経度を小数第1位に丸めてブラウザからOpen-Meteoへ送信します。通信時に同社へIPアドレスも伝わります。表示中は約30分ごとに更新します。このサイトでは位置情報を保存しません。"}
      </p>
      <p>
        {en
          ? "Press the weather button again to stop updates. You can revoke location access in your browser settings. "
          : "天気ボタンをもう一度押すと更新が止まります。位置情報の許可はブラウザの設定で取り消せます。"}
        <a href="https://open-meteo.com/en/terms">
          {en
            ? "Open-Meteo terms and privacy"
            : "Open-Meteoの利用規約とプライバシー情報"}
        </a>
      </p>
      <h2>{en ? "Hosting and external links" : "配信サービスと外部リンク"}</h2>
      <p>
        {en
          ? "When this site is served via GitHub Pages, GitHub logs IP addresses for security. External sites such as social networks apply their own privacy policies. "
          : "GitHub Pagesで配信する場合、GitHubはセキュリティのために訪問者のIPアドレスを記録します。SNSなどのリンク先では各サービスのプライバシーポリシーが適用されます。"}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          {en ? "GitHub Privacy Statement" : "GitHubのプライバシー声明"}
        </a>
      </p>
      <h2>{en ? "Contact" : "お問い合わせ"}</h2>
      <p>
        {en
          ? "For privacy questions, reach KEITA via "
          : "個人情報の取り扱いに関するお問い合わせは、"}
        <Link to="/contact">{en ? "Contact" : "連絡先"}</Link>
        {en ? "." : "に掲載しているSNSからお願いします。"}
      </p>
    </article>
  );
}
