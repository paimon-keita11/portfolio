export const stories = [
  {
    id: "build",
    title: "I Build.",
    ja: [
      "C#を中心としたWebアプリケーションの開発に携わっています。",
      "ECサイトのカスタマイズやバッチ開発、既存機能のリプレース、新規画面の構築などを経験してきました。",
      "また、Windows ServerやIISの運用・保守、ISMSの運用・外部監査対応、PCI DSSに関する調査などにも携わってきました。",
    ],
    en: [
      "I develop web applications primarily in C#.",
      "I’ve customized e-commerce sites, developed batch jobs, replaced existing features and built new screens.",
      "I’ve also operated and maintained Windows Server and IIS, helped run an information security management system (ISMS), supported external audits and researched PCI DSS.",
    ],
    alt: [
      "窓辺のデスクでコードを書く私を見上げる、水色のバンダナを着けた柴犬",
      "A Shiba in a blue bandana looks up as I write code by the window.",
    ],
  },
  {
    id: "learn",
    title: "I Learn.",
    ja: [
      "プログラミング、インフラ、|セキュリティを中心に|日々学習しています。",
      "OSSへのコントリビュートや|CTFへの参加など、|業務外での技術活動にも|取り組んでいます。",
    ],
    en: [
      "I study programming, infrastructure and security every day.",
      "Outside work, I contribute to open source and take part in capture-the-flag competitions.",
    ],
    alt: [
      "技術書に囲まれ、参考書を開いたシベリアンハスキー",
      "A Siberian Husky studies among stacks of technical books.",
    ],
  },
  {
    id: "play",
    title: "I Play.",
    ja: [
      "趣味はゲームです。",
      "自宅でゲームを楽しんだり、|Pokémon GOをプレイしながら|街を散策したりしています。",
    ],
    en: [
      "I love playing games.",
      "I play at home and explore the city on foot while playing Pokémon GO.",
    ],
    alt: [
      "スマートフォンを片手にゴールデンレトリバーと公園を歩く私",
      "I walk through the park with a Golden Retriever, phone in hand.",
    ],
  },
  {
    id: "read",
    title: "I Read.",
    ja: ["読書も趣味の一つです。", "ゆっくりと本を読む時間を|楽しんでいます。"],
    en: ["I also love reading.", "I enjoy taking my time with a good book."],
    alt: [
      "夕暮れのソファで本を読む私と、隣で眠るサモエド",
      "I read on the sofa at dusk while a Samoyed sleeps beside me.",
    ],
  },
] as const;
export const experience = [
  {
    id: "development",
    ja: [
      "Webアプリケーション開発",
      "C#を中心としたWebアプリケーションの開発",
      "柴犬とノートPC",
      "ECサイトのカスタマイズ",
      "バッチ開発",
      "基盤システムの業務フロー改訂",
      "既存機能のリプレース",
      "新規画面の構築",
    ],
    en: [
      "Web application development",
      "Building web applications in C#",
      "Shiba and laptop",
      "Customizing e-commerce sites",
      "Developing batch jobs",
      "Revising core system workflows",
      "Replacing existing features",
      "Building new screens",
    ],
  },
  {
    id: "testing",
    ja: [
      "テスト・品質保証",
      "テスターとしての業務経験",
      "チェックリストとボーダーコリー",
      "テスト設計",
      "テスト実施",
      "結合テスト",
      "受入テスト",
    ],
    en: [
      "Testing & quality assurance",
      "Working as a tester",
      "Border Collie and checklist",
      "Test design",
      "Test execution",
      "Integration testing",
      "Acceptance testing",
    ],
  },
  {
    id: "infrastructure",
    ja: [
      "インフラ",
      "インフラの運用・保守業務",
      "サーバーとハスキー",
      "Windows Serverの運用・保守",
      "IISの運用・保守",
    ],
    en: [
      "Infrastructure",
      "Operations and maintenance",
      "Husky and servers",
      "Windows Server administration",
      "IIS administration",
    ],
  },
  {
    id: "security",
    ja: [
      "情報セキュリティ",
      "情報セキュリティ関連業務",
      "盾とゴールデンレトリバー",
      "ISMSの運用",
      "ISMS外部監査対応",
      "PCI DSS関連調査",
    ],
    en: [
      "Information security",
      "Security operations",
      "Golden Retriever and shield",
      "Operating an ISMS",
      "Supporting external ISMS audits",
      "PCI DSS research",
    ],
  },
  {
    id: "part-time",
    ja: [
      "アルバイト",
      "接客・調理の経験",
      "白茶の犬",
      "ガソリンスタンド",
      "定食屋のキッチン",
      "スポーツジムの受付",
    ],
    en: [
      "Part-time work",
      "Customer service and kitchen work",
      "Cream dog",
      "Gas station",
      "Kitchen at a Japanese diner",
      "Gym reception",
    ],
  },
] as const;
export const artwork = (file: string) => "./images/about/" + file + ".webp";
