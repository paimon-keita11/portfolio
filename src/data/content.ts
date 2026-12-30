export const name = "KEITA";
export const specialty = ["Web Development", "Cloud", "Security"];
export const roles = [
  "Software Engineer",
  "Web Developer",
  "Cloud Engineer",
  "Technical Writer",
  "Cybersecurity Enthusiast",
];
export const social: Record<string, string> = {
  GitHub: "https://github.com/paimon-keita11",
  Qiita: "https://qiita.com/keitakei777",
};
export const contactLinks = {
  X: "https://x.com/paimonkeita11",
  Instagram: "https://www.instagram.com/paimonkeita/",
  ...social,
};
export const pages = [
  "Home",
  "About",
  "Skills",
  "Works",
  "Certifications",
  "Articles",
  "TODO",
  "Contact",
];
export const dogs = [
  "samoyed",
  "husky",
  "golden",
  "shiba",
  "collie",
  "black-shiba",
  "cream",
];
export const destinations = [
  "Contact",
  "Skills",
  "Works",
  "About",
  "Articles",
  "TODO",
  "Certifications",
];
export const intro = [
  "C#を中心としたWebアプリケーション開発を経験。インフラの運用保守や情報セキュリティ関連業務にも携わり、開発・インフラ・セキュリティの知識を活かしたエンジニアを目指しています。",
  "技術記事の執筆やOSSへのコントリビュート、CTFへの参加など、業務外での技術活動にも取り組んでいます。",
];
export const career = [
  ["", "Webアプリケーション開発", "C#を中心とした開発"],
  ["", "インフラ", "運用・保守業務"],
  ["", "情報セキュリティ", "情報セキュリティ関連業務"],
];
export const vision = {
  強み: "開発と運用保守の両方を経験し、セキュリティの視点も持ってシステムを考えられることです。",
  今後の目標:
    "Web開発を軸に、クラウドでの運用やセキュリティまで見通せるエンジニアを目指しています。",
};
export const roadmap = [
  {
    title: ["資格取得", "Certifications"],
    goals: [
      {
        ja: "LPIC-3 Security（303試験）に合格する",
        en: "Pass the LPIC-3 Security exam (303)",
        done: false,
      },
      {
        ja: "情報処理安全確保支援士試験に合格する",
        en: "Pass the Registered Information Security Specialist Examination",
        done: false,
      },
    ],
  },
  {
    title: ["技術発信", "Technical writing"],
    goals: [
      {
        ja: "Qiitaに年間100記事を投稿する",
        en: "Publish 100 articles on Qiita",
        done: false,
      },
    ],
  },
  {
    title: ["イベント参加", "Events"],
    goals: [
      {
        ja: "CTFに年間2回以上参加する",
        en: "Take part in at least two CTF competitions",
        done: false,
      },
      {
        ja: "ハッカソンに年間2回以上参加する",
        en: "Take part in at least two hackathons",
        done: false,
      },
    ],
  },
  {
    title: ["OSS活動", "Open source"],
    goals: [
      {
        ja: "OSSへの貢献を継続する",
        en: "Keep contributing to open source",
        done: false,
      },
    ],
  },
  {
    title: ["個人開発", "Personal projects"],
    goals: [
      {
        ja: "個人サービスを公開する",
        en: "Launch a personal project",
        done: false,
      },
    ],
  },
];
export const categories = [
  "Web Applications",
  "OSS Contributions",
  "Hackathon",
  "Security",
  "Other",
];
export type Work = {
  category: string;
  title: string;
  thumbnail?: string;
  summary: string;
  summaryEn?: string;
  roleEn?: string;
  date?: string;
  proof?: string;
  merged?: boolean;
  tech: string[];
  role: string;
  github?: string;
  article?: string;
  url?: string;
};

export const events = [
  { title: "L3m0n CTF 2026 Qualifiers", date: "2026-11-28", proof: "lemon" },
  {
    title: "RedReaper Qualification 2026",
    date: "2026-11-27",
    proof: "redreaper",
    score: [
      "世界順位 52 / 369 · 2,910点 · 30フラグ",
      "Global rank 52 of 369 · 2,910 points · 30 flags",
    ],
  },
  { title: "InIt CTF 2026", date: "2026-11-14", proof: "init" },
];
export const works: Work[] = [
  {
    title: "Personal Portfolio Website",
    category: "Web Applications",
    url: "https://paimon-keita11.github.io/portfolio/",
    github: "https://github.com/paimon-keita11/portfolio",
    summary:
      "自身の経歴、保有資格、技術記事、OSS活動、CTF参加実績などを紹介するために制作した個人ポートフォリオサイトです。",
    summaryEn:
      "I built this portfolio to share my experience, certifications, technical articles, open-source contributions and CTF participation.",
    role: "日英切り替え、ダークモード、アニメーション、天気情報の取得、Qiita記事の表示、GitHub Pagesでの公開、GA4の計測コード実装",
    roleEn:
      "Japanese and English support, dark mode, animation, local weather, Qiita articles, GitHub Pages deployment and GA4 instrumentation",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "CSS Modules",
      "GSAP",
    ],
  },
  {
    category: "OSS Contributions",
    title: "Mailpit #796",
    date: "2026-12-11",
    merged: true,
    github: "https://github.com/axllent/mailpit/pull/796",
    summary:
      "ピリオドを含むタグや似た名前のタグを選んだときに、サイドバーで正しいタグだけが強調・切り替えされるように修正しました。",
    summaryEn:
      "Fixed highlighting and selection for tags with dots or similar prefixes in the sidebar.",
    role: "タグの照合処理を修正",
    roleEn: "Tag matching fix",
    tech: ["Vue.js", "JavaScript"],
  },
  {
    category: "OSS Contributions",
    title: "EC-CUBE #6362",
    date: "2025-05-07",
    merged: true,
    github: "https://github.com/EC-CUBE/ec-cube/pull/6362",
    summary:
      "カテゴリCSVの取り込み時に親カテゴリIDの検証でエラーになる条件を調べ、原因が伝わるようにメッセージを改善しました。",
    summaryEn:
      "Investigated parent category ID validation during CSV import and clarified the error message.",
    role: "原因調査・エラーメッセージの改善",
    roleEn: "Investigation and error message improvement",
    tech: ["EC-CUBE", "CSV"],
  },
  ...events.map((e) => ({
    category: "Security",
    title: e.title,
    date: e.date,
    proof: "./images/ctf/" + e.proof + ".webp",
    role: "CTF参加",
    roleEn: "CTF participation",
    tech: [],
    summary: e.score?.[0] ?? "オンラインで開催されたCTFに参加しました。",
    summaryEn: e.score?.[1] ?? "Participated in this online CTF.",
  })),
];
type Certificate = {
  title: string;
  date?: string;
  issuer?: string;
  url?: string;
  expiry?: string;
  badge?: string;
};
export const certificates: Record<string, Certificate[]> = {
  AWS: [
    { title: "AWS Certified Cloud Practitioner" },
    { title: "AWS Certified Solutions Architect – Associate" },
    { title: "AWS Certified Developer – Associate" },
  ],
  Microsoft: ["AZ-900", "AI-900", "AI-102", "DP-900", "PL-900", "SC-900"].map(
    (title) => ({ title }),
  ),
  Linux: [{ title: "LPIC Level 1" }, { title: "LPIC Level 2" }],
  Security: [
    { title: "情報セキュリティマネジメント試験" },
    { title: "認定ネットワークディフェンダー（CND）" },
  ],
  Programming: [
    { title: "Java Silver SE 17" },
    { title: "PHP7技術者認定初級試験" },
  ],
  Other: [{ title: "ITパスポート試験" }, { title: "G検定" }],
};
export const annual = {
  投稿記事数: 141,
  "閲覧数（PV）": 135932,
  Contribution: 219,
  いいね: 71,
  ストック: 14,
};
export const period = "2026.01.01 – 2026.12.25";
export const award =
  "投稿記事数・閲覧数ともに上位1% ／ Qiita Tech Festa 2026 アウトプット大会優勝";
