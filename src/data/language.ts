import { createContext, useContext } from "react";
import { intro, career, vision, award, roles, specialty } from "./content";
export const Language = createContext(false);
const japanese: Record<string, string> = {
  Home: "ホーム",
  TODO: "目標",
  Privacy: "プライバシーポリシー",
  About: "自己紹介",
  Skills: "スキル",
  Works: "制作物",
  Certifications: "資格",
  Articles: "記事",
  Contact: "連絡先",

  "Programming Languages": "プログラミング言語",
  Frameworks: "フレームワーク",
  "Infrastructure / Cloud": "インフラ・クラウド",
  Database: "データベース",
  Security: "セキュリティ",
  All: "すべて",
  "Web Applications": "Webアプリ",
  "OSS Contributions": "OSS活動",
  Hackathon: "ハッカソン",
  Other: "その他",
  Programming: "プログラミング",
};
const english: Record<string, string> = {
  TODO: "Goals",
  "PCI DSS関連調査": "PCI DSS research",
  実務: "Professional",
  情報セキュリティマネジメント試験:
    "Information Security Management Examination",
  "認定ネットワークディフェンダー（CND）": "Certified Network Defender (CND)",
  PHP7技術者認定初級試験: "PHP 7 Engineer Certification (Beginner)",
  ITパスポート試験: "IT Passport Examination",
  G検定: "JDLA Deep Learning for GENERAL",
  投稿記事数: "Posts",
  "閲覧数（PV）": "Page views",
  いいね: "Likes",
  ストック: "Bookmarks",
  サモエド: "Samoyed",
  シベリアンハスキー: "Siberian Husky",
  ゴールデンレトリバー: "Golden Retriever",
  柴犬: "Shiba Inu",
  ボーダーコリー: "Border Collie",
  首をかしげた黒柴: "Black Shiba with a tilted head",
  片耳を折った白茶の犬: "Cream dog with one folded ear",
};
const enContent = {
  intro: [
    "I develop web applications primarily in C#. I’ve also worked in infrastructure operations and information security. My goal is to bring those three perspectives together in my engineering work.",
    "Outside work, I write technical articles, contribute to open source and take part in capture-the-flag competitions.",
  ],
  career: [
    ["", "Web application development", "Building applications in C#"],
    ["", "Infrastructure", "Operations and maintenance"],
    ["", "Information security", "Supporting information security operations"],
  ],
  vision: {
    Strengths:
      "Having worked in both development and operations, I consider how a system will run and how to keep it secure.",
    "Career goals":
      "I want to build web applications with a clear understanding of cloud operations and security.",
  },
  award:
    "Top 1% for both posts and page views · Winner of the Qiita Tech Festa 2026 publishing competition",
  roles,
  specialty,
};
const jaContent = {
  intro,
  career,
  vision,
  award,
  roles: [
    "ソフトウェアエンジニア",
    "Web開発者",
    "クラウドエンジニア",
    "テクニカルライター",
    "サイバーセキュリティ愛好家",
  ],
  specialty: ["Web開発", "クラウド", "セキュリティ"],
};
export function useLanguage() {
  const en = useContext(Language);
  const label = (key: string) => (en ? english : japanese)[key] ?? key;
  return { en, label, ...(en ? enContent : jaContent) };
}
