export const groups = {
  languages: ["プログラミング言語", "Programming languages"],
  frontend: ["フロントエンド", "Frontend"],
  infrastructure: ["インフラ", "Infrastructure"],
  tools: ["開発・管理ツール", "Development tools"],
  security: ["セキュリティ", "Security"],
} as const;
export interface Skill {
  id: string;
  category: keyof typeof groups;
  name: string;
  icon: string;
  workDetails: [string, string][];
}
export const skills: Skill[] = [
  {
    id: "csharp-C#",
    category: "languages",
    name: "C#",
    icon: "csharp",
    workDetails: [
      ["ECサイトのカスタマイズ", "E-commerce customization"],
      ["バッチ開発", "Batch jobs"],
      ["基盤システムの業務フロー改訂", "Core system workflow revisions"],
      ["既存機能のリプレース", "Replacing features"],
      ["新規画面の構築", "Building new screens"],
    ],
  },
  {
    id: "html5-HTML",
    category: "frontend",
    name: "HTML",
    icon: "html5",
    workDetails: [["HTMLを使った画面開発", "Building interfaces with HTML"]],
  },
  {
    id: "windows8-Windows Server",
    category: "infrastructure",
    name: "Windows Server",
    icon: "windows8",
    workDetails: [
      ["Windows Serverの運用・保守", "Server operations and maintenance"],
    ],
  },
  {
    id: "shield-ISMS",
    category: "security",
    name: "ISMS",
    icon: "shield",
    workDetails: [
      ["ISMSの運用", "ISMS operations"],
      ["ISMS外部監査対応", "External audit support"],
    ],
  },
  {
    id: "css3-CSS",
    category: "frontend",
    name: "CSS",
    icon: "css3",
    workDetails: [
      ["CSSによるレイアウトと装飾", "Page layout and styling with CSS"],
    ],
  },
  {
    id: "lock-PCI DSS",
    category: "security",
    name: "PCI DSS",
    icon: "lock",
    workDetails: [["PCI DSS関連調査", "PCI DSS research"]],
  },
  {
    id: "python-Python",
    category: "languages",
    name: "Python",
    icon: "python",
    workDetails: [
      [
        "Seleniumを使ったブラウザ操作の自動化",
        "Browser automation with Selenium",
      ],
    ],
  },
  {
    id: "windows8-IIS",
    category: "infrastructure",
    name: "IIS",
    icon: "windows8",
    workDetails: [["IISの運用・保守", "IIS operations and maintenance"]],
  },
  {
    id: "javascript-JavaScript",
    category: "languages",
    name: "JavaScript",
    icon: "javascript",
    workDetails: [["jQueryを使った画面開発", "UI development with jQuery"]],
  },
  {
    id: "jquery-jQuery",
    category: "frontend",
    name: "jQuery",
    icon: "jquery",
    workDetails: [["JavaScriptによる画面開発", "JavaScript UI development"]],
  },
  {
    id: "tfs-TFS",
    category: "tools",
    name: "TFS",
    icon: "tfs",
    workDetails: [
      [
        "Team Foundation Serverを業務で使用",
        "Used Team Foundation Server at work",
      ],
    ],
  },
  {
    id: "microsoftsqlserver-SSMS",
    category: "tools",
    name: "SSMS",
    icon: "microsoftsqlserver",
    workDetails: [
      [
        "SQL Server Management Studioを業務で使用",
        "Used SQL Server Management Studio at work",
      ],
    ],
  },
  {
    id: "selenium-Selenium",
    category: "tools",
    name: "Selenium",
    icon: "selenium",
    workDetails: [
      ["Pythonによるブラウザ操作の自動化", "Browser automation in Python"],
    ],
  },
];
