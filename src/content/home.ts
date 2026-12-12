// 首頁內容（中英雙語）。公開網站：只寫 Lily，不寫真名
import type { IconName } from "../components/Icon";
import type { L } from "../lib/i18n";

export const ui = {
  nav: {
    about: { zh: "關於", en: "About" },
    experience: { zh: "經歷", en: "Experience" },
    skills: { zh: "能力", en: "Skills" },
    works: { zh: "作品", en: "Works" },
    contact: { zh: "聯絡", en: "Contact" },
  },
  heroRole: { zh: "Lily｜設計背景的前端工程師", en: "Lily · Front-end engineer with a design background" },
  scroll: { zh: "往下捲動", en: "Scroll" },
  backToWorks: { zh: "回到作品列表", en: "Back to works" },
  view: { zh: "看作品", en: "View project" },
  company: { zh: "公司專案", en: "Company project" },
  personal: { zh: "個人作品", en: "Personal project" },
  live: { zh: "展示網站", en: "Demo site" },
  repo: { zh: "原始碼", en: "Source" },
  nextWork: { zh: "下一個作品", en: "Next work" },
  allWorks: { zh: "全部作品", en: "All works" },
  myRole: { zh: "我的角色", en: "My role" },
  period: { zh: "期間", en: "Period" },
  stack: { zh: "技術", en: "Stack" },
  notFound: { zh: "找不到這個作品", en: "Work not found" },
} satisfies Record<string, L | Record<string, L>>;

export const about = {
  hello: { zh: "Hello，我是 Lily", en: "Hello, I'm Lily" },
  headline: { zh: "設計 4 年 × 前端 4 年", en: "4 years of design × 4 years of front-end" },
  body: {
    zh: "職涯早期做平面設計，也畫過 App 介面。做著做著發現，我更喜歡用程式把畫面和互動做出來的感覺，就轉當前端工程師了。現在每天寫 React 和 Next.js，身分驗證、部署，還有 AWS 雲端服務也都會碰到。因為做過設計，拿到設計稿我會先想：為什麼這樣排？流程順不順？載入中、出錯的時候要長怎樣？先想清楚再動手，跟設計師也比較好溝通。",
    en: "I started my career in graphic design and also drew app screens. Along the way I found I enjoyed building those screens and interactions in code even more, so I became a front-end engineer. These days I write React and Next.js every day, and I work with authentication, deployments and AWS cloud services. Because I came from design, the first things I ask about a mockup are: why is it laid out this way, does the flow make sense, and what should it look like while loading or when something fails? Thinking it through first makes building smoother and talking with designers easier.",
  },
  habitsTitle: { zh: "下班的我", en: "Off the clock" },
  habits: [
    { img: "/img/habit_draw.svg?v=2", title: { zh: "畫插畫", en: "Illustration" } },
    { img: "/img/habit_hiking.svg?v=2", title: { zh: "爬山", en: "Hiking" } },
    { img: "/img/habit_video.svg?v=2", title: { zh: "追劇、電影、動畫", en: "Dramas, films, anime" } },
    { img: "/img/habit_cat.svg?v=2", title: { zh: "愛貓", en: "Cats" } },
  ],
};

export type Job = { period: string; company: L; role: L; kind: "design" | "dev"; summary: L; highlights: L[]; current?: boolean;
  /** 沒 hover 時的裝飾小圖示（代表這份工作做的事） */
  icons: IconName[] };

export const experience: { title: L; lead: L; jobs: Job[] } = {
  title: { zh: "經歷", en: "Experience" },
  lead: { zh: "從設計到前端：每一段都讓我更懂使用者，也更懂工程", en: "From design to engineering: every step taught me more about users and about code" },
  jobs: [
    {
      period: "2024 – now",
      company: { zh: "Readmoo 讀墨", en: "Readmoo" },
      role: { zh: "前端工程師", en: "Front-end Engineer" },
      kind: "dev",
      icons: ["route", "fingerprint", "sparkle"],
      current: true,
      summary: { zh: "電子書平台：Next.js 架構遷移、身分驗證系統、活動平台", en: "E-book platform: Next.js migration, identity systems, campaign platform" },
      highlights: [
        { zh: "把 PHP＋React 舊站逐步遷移到 Next.js App Router", en: "Migrating the PHP + React site to Next.js App Router, page by page" },
        { zh: "開發 Passkey、驗證碼等多元登入，並為 mooInk 閱讀器設計跨裝置 SSO", en: "Built passkey and one-time-code sign-in, plus cross-device SSO for mooInk e-readers" },
        { zh: "一手建立活動專案，做成可重複使用的活動模板", en: "Founded the campaign project and turned it into reusable templates" },
      ],
    },
    {
      period: "2021 – 2023",
      company: { zh: "PChome 網路家庭", en: "PChome" },
      role: { zh: "前端工程師", en: "Front-end Engineer" },
      kind: "dev",
      icons: ["sheet", "cart", "gauge"],
      summary: { zh: "易安網投保流程、後台 CMS、24h 購物檔期活動頁", en: "Insurance purchase flows, CMS, PChome 24h sale campaigns" },
      highlights: [
        { zh: "用 Nuxt／Vue 把多步驟投保表單與保險規則模組化", en: "Modular multi-step insurance forms and rules in Nuxt / Vue" },
        { zh: "後台 CMS：角色權限、保單管理、資料審核介面", en: "CMS with role permissions, policy management and review screens" },
        { zh: "雙 11、雙 12 檔期活動頁，用 GSAP 做捲動動畫並顧效能", en: "11.11 / 12.12 campaign pages with GSAP scroll animation, tuned for peak traffic" },
      ],
    },
    {
      period: "2018 – 2020",
      company: { zh: "17Life 康太數位", en: "17Life" },
      role: { zh: "UI 設計師", en: "UI Designer" },
      kind: "design",
      icons: ["device", "users", "palette"],
      summary: { zh: "品牌 App 介面設計、易用性測試、活動頁設計與切版", en: "Brand app UI, usability testing, campaign design and build" },
      highlights: [
        { zh: "大魯閣草衙道 App UI，用 Zeplin 交付規格", en: "UI for a shopping-mall app, specs handed off in Zeplin" },
        { zh: "參與全家、新光三越、台新銀行等 App 改版", en: "Redesigns for retail and banking brand apps" },
        { zh: "必勝客線上訂購流程易用性測試與改善建議", en: "Usability testing of a pizza chain's online ordering flow" },
      ],
    },
    {
      period: "2012 – 2015",
      company: { zh: "三民書局", en: "San Min Book" },
      role: { zh: "平面設計師", en: "Graphic Designer" },
      kind: "design",
      icons: ["pen", "image", "layers"],
      summary: { zh: "書籍排版、封面與文宣設計，以及活動網頁切版", en: "Book layout, covers, print collateral and campaign web pages" },
      highlights: [
        { zh: "與編輯合作書籍內文排版與封面設計", en: "Book interior layout and covers with editors" },
        { zh: "官網書籍活動網頁的視覺設計與切版", en: "Designed and built campaign pages for the bookstore site" },
      ],
    },
  ],
};

export type Ability = { icon: IconName; title: L; text: L };

export const skills: { title: L; lead: L; abilities: Ability[]; stacks: { title: L; items: string[] }[] } = {
  title: { zh: "我能做什麼", en: "What I bring" },
  lead: { zh: "從介面到 API，能獨立完成功能", en: "From interface to API, I can ship a feature end to end" },
  abilities: [
    { icon: "code", title: { zh: "網頁開發", en: "Web development" }, text: { zh: "React／Next.js（App Router、SSR／ISR）、TypeScript；也寫過 Vue 3／Nuxt", en: "React / Next.js (App Router, SSR / ISR) and TypeScript; I have also built with Vue 3 / Nuxt" } },
    { icon: "plug", title: { zh: "API 開發與串接", en: "Building & integrating APIs" }, text: { zh: "串接 RESTful API；用 Next.js Route Handlers 開發後端 API，例如 mooInk 跨裝置登入的登入、註冊、token 換發", en: "REST integration, plus back-end APIs built with Next.js Route Handlers, such as sign-in, sign-up and token refresh for mooInk cross-device login" } },
    { icon: "tools", title: { zh: "內部工具", en: "Internal tools" }, text: { zh: "內部 NPM 私有套件（共用 Icon）；Google Sheets 讓行銷自行更新活動", en: "Private NPM icon package; Google Sheets so marketing can update campaigns" } },
    { icon: "sparkle", title: { zh: "AI 協作開發", en: "AI-assisted workflow" }, text: { zh: "開發流程上，把常做的事寫成 Claude Code Skill、整理 AGENTS.md，讓 AI 照團隊慣例寫程式；產品上，串接 Gemini 做年度報告的 AI 互動", en: "In the workflow, I turn routine work into Claude Code skills and keep AGENTS.md up to date so AI writes code the team's way; in the product, I built a Gemini-powered feature for the annual reading report" } },
    { icon: "rocket", title: { zh: "雲端部署與維運", en: "Cloud deployment & operations" }, text: { zh: "在 AWS Amplify、Vercel 部署 Next.js，用 GitHub Actions 把靜態網站部署到 S3＋CloudFront；用 CloudWatch、Sentry 排查線上問題", en: "Ship Next.js on AWS Amplify and Vercel, and static sites to S3 + CloudFront through GitHub Actions; trace production issues with CloudWatch and Sentry" } },
    { icon: "pen", title: { zh: "與設計協作", en: "Design partnership" }, text: { zh: "看得懂設計意圖，也做過易用性測試；開發時從使用者角度檢查流程，主動補齊載入、錯誤、RWD 等設計稿沒畫到的狀態，減少來回修改", en: "Reads designs for intent and has run usability tests; checks flows from the user's side and fills in loading, error and responsive states the mockups left out, so there's less back-and-forth" } },
  ],
  stacks: [
    { title: { zh: "前端", en: "Front-end" }, items: ["React", "Next.js", "TypeScript", "Vue / Nuxt", "Tailwind CSS", "GSAP", "Lottie"] },
    { title: { zh: "雲端、身分驗證與部署", en: "Cloud, identity & deploy" }, items: ["AWS Amplify", "Cognito", "WebAuthn", "S3 + CloudFront", "GitHub Actions", "Vercel", "CloudWatch", "Sentry", "Firebase"] },
    { title: { zh: "設計", en: "Design" }, items: ["Figma", "Photoshop", "Illustrator", "InDesign", "After Effects"] },
  ],
};

export const contact = {
  title: { zh: "Contact", en: "Contact" },
  points: [
    { zh: "從介面到 API，能獨立完成功能", en: "I ship features end to end, from UI to API" },
    { zh: "熟悉身分驗證、部署與線上維運", en: "I know identity, deployment and production support" },
    { zh: "懂設計，讓介面好用、協作順暢", en: "I speak design, so products stay usable and teams stay in sync" },
  ],
  links: [
    { icon: "github" as const, label: "GitHub", href: "https://github.com/daylilystudio" },
    { icon: "linkedin" as const, label: "LinkedIn", href: "https://www.linkedin.com/in/daylily/" },
  ],
  guestbook: {
    title: { zh: "留言板", en: "Guestbook" },
    name: { zh: "名字", en: "Name" },
    message: { zh: "留言（最多 72 字）", en: "Message (up to 72 characters)" },
    color: { zh: "顏色", en: "Colour" },
    send: { zh: "送出", en: "Send" },
    required: { zh: "名字和留言都要填喔", en: "Please fill in both fields" },
    total: { zh: "則留言", en: "messages" },
    offline: { zh: "留言板暫時無法載入", en: "The guestbook is unavailable right now" },
  },
};
