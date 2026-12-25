// 作品與每個作品的簡報頁內容（中英雙語）
// 公司作品：只放畫面截圖與架構示意圖，不放程式碼、內部網址或設定值
import type { IconName } from "../components/Icon";
import type { L } from "../lib/i18n";

export type Shot = { src: string; alt: L; device?: "desktop" | "mobile"; caption?: L };
export type Item = { icon: IconName; title: L; text: L };

export type Slide =
  | { type: "points"; title: L; lead?: L; items: Item[]; shot?: Shot }
  | { type: "flow"; title: L; lead?: L; steps: { title: L; text: L; icon: IconName }[]; notes?: Item[] }
  | { type: "gallery"; title: L; lead?: L; shots: Shot[] }
  | { type: "challenges"; title: L; items: { title: L; problem: L; solution: L }[]; takeaway?: L }
  | { type: "stats"; title: L; lead?: L; items: { value: string; label: L }[] }
  | { type: "credit"; title: L; mine: L[]; team?: L }
  | { type: "demo"; title: L; lead?: L; demo: "login" | "sso" | "migration" | "events"; notes?: Item[] };

export type Work = {
  slug: string;
  kind: "company" | "personal";
  title: L;
  subtitle: L;
  period: string;
  role: L;
  tags: string[];
  /** 卡片和封面的圖；公司作品沒有公開截圖時用 icon 做的封面 */
  cover?: string;
  /** 封面裁切時保留哪一部分（CSS object-position），預設置中 */
  coverPosition?: string;
  coverIcon?: IconName;
  accent: string;
  links?: { live?: string; repo?: string };
  /** 狀態說明（例如已被新版取代） */
  note?: L;
  slides: Slide[];
};

const zh = (zh: string, en: string): L => ({ zh, en });

export const works: Work[] = [
  // ───────────────────────── Readmoo：Next.js 架構遷移 ─────────────────────────
  {
    slug: "readmoo-nextjs",
    kind: "company",
    title: zh("Readmoo 官網 Next.js 遷移", "Readmoo: Migrating to Next.js"),
    subtitle: zh("新舊系統並存，逐頁把電子書平台搬到 Next.js App Router", "Moving an e-book platform to Next.js App Router, page by page, while the old site keeps running"),
    period: "2025 – now",
    role: zh("團隊開發", "Team project"),
    tags: ["Next.js App Router", "ISR", "rewrites", "AWS Amplify", "i18n"],
    cover: "/shots/readmoo-home.jpg",
    coverIcon: "layers",
    accent: "#3d6d99",
    note: zh("與團隊共同開發，持續遷移中", "Built with the team and still in progress"),
    slides: [
      {
        type: "gallery",
        title: zh("新版首頁", "The new home page"),
        lead: zh("Next.js 版本的電子書平台首頁，電腦與手機（尚未上線，畫面已模糊處理）", "The Next.js e-book store, desktop and mobile (not launched yet, so the screens are blurred)"),
        shots: [
          { src: "/shots/readmoo-home.jpg", alt: zh("Readmoo 首頁", "Readmoo home page"), device: "desktop" },
          { src: "/shots/readmoo-home-mobile.jpg", alt: zh("Readmoo 手機版首頁", "Readmoo home on mobile"), device: "mobile" },
        ],
      },
      {
        type: "points",
        title: zh("為什麼要遷移", "Why migrate"),
        lead: zh("目標：SEO、首屏速度，和長期的維護性", "Goals: SEO, first-load speed and long-term maintainability"),
        items: [
          { icon: "layers", title: zh("舊站：PHP＋React", "Old site: PHP + React"), text: zh("前後端綁在一起，改一頁要動很多地方", "Front and back end are tangled; one change touches many places") },
          { icon: "gauge", title: zh("首屏與 SEO", "First load and SEO"), text: zh("改用伺服器渲染與快取，搜尋引擎和使用者都更快看到內容", "Server rendering and caching get content to users and crawlers sooner") },
          { icon: "plug", title: zh("前後端分離", "Clean API boundary"), text: zh("新站只透過 API 跟後端溝通，前端可以獨立開發、部署", "The new site talks to the back end only through APIs, so it ships on its own") },
        ],
      },
      {
        type: "demo",
        demo: "migration",
        title: zh("架構：新舊並存、逐步遷移", "Architecture: run both, migrate gradually"),
        lead: zh("還沒搬的頁面交給舊站，搬好的頁面由 Next.js 接手；使用者感覺不到切換", "Pages not yet migrated fall back to the old site; migrated pages are served by Next.js. Users never notice the switch"),
      },
      {
        type: "points",
        title: zh("技術做法", "How it works"),
        items: [
          { icon: "route", title: zh("rewrites 串起所有專案", "rewrites tie the projects together"), text: zh("活動專案、看書網頁、mooInk 登入頁都在主網域下，共用登入狀態", "Campaigns, the web reader and the mooInk login page all live under the main domain and share the session") },
          { icon: "clock", title: zh("依平台選渲染策略", "Rendering per platform"), text: zh("主專案在 Amplify 用 ISR 快取；活動專案在 Vercel 用 PPR，靜態外殼先出現", "ISR on Amplify for the main app; PPR on Vercel for campaigns, so the static shell appears first") },
          { icon: "globe", title: zh("多語系路由", "Localized routes"), text: zh("網址帶語系（zh-TW／en-US）；改版後網址有變的頁面（例如 /book/… 改為 /product/…），舊網址自動轉到新頁，舊連結和搜尋排名不會失效", "Locale in the URL (zh-TW / en-US). Where a page's URL changed (such as /book/… to /product/…), the old URL redirects to the new one, so old links and search rankings keep working") },
          { icon: "sparkle", title: zh("按需更新快取", "On-demand cache refresh"), text: zh("頁面用 ISR 快取，平常要等過期才會更新；編輯在後台改了內容，可以直接清掉相關頁面的快取，新內容馬上就會出現", "Pages are cached with ISR and normally refresh only when the cache expires. After editors change content, they can clear the affected pages' cache from the admin panel and the update shows up right away") },
        ],
      },
      {
        type: "points",
        title: zh("效能優化", "Performance"),
        lead: zh("起因是發現首頁在小手機上載入很慢：從手機端的載入體積、圖片和捲動，一路查到伺服器冷啟動，逐一修掉", "It started when the home page loaded slowly on small phones. I traced it from payload size, images and scrolling on the phone all the way to server cold starts, and fixed each one"),
        items: [
          { icon: "code", title: zh("全站 HTML 減少約 75%", "Site-wide HTML down about 75%"), text: zh("全站共用的按鈕樣式設定讓每個按鈕都帶著整包 CSS，頁面大半都是 inline CSS，還有數千個用不到的隱藏節點；改用 MUI variants 只產生實際用到的樣式，首頁 HTML 從 4.8MB 降到 1.1MB", "A shared button theme setting made every button carry the full style matrix, so most of each page was inline CSS, plus thousands of hidden nodes nobody used. MUI variants now generate only the styles in use; the home page HTML went from 4.8MB to 1.1MB") },
          { icon: "layers", title: zh("載入體積", "Smaller bundles"), text: zh("icon 套件（1.35MB）與電話號碼套件移出每頁都要載的共用 bundle；Sentry 移出伺服器端打包，首頁 chunk 減半。首頁下方 9 個出版社 logo（約 680KB）會搶先下載，拖慢首屏主圖，改成延遲載入", "The icon package (1.35MB) and the phone-number package left the bundle every page loads; moving Sentry out of the server bundle halved the home-page chunk. Nine publisher logos far down the home page (about 680KB) were downloading early and competing with the main image, so they now lazy-load") },
          { icon: "device", title: zh("手機捲動不再卡頓", "Smoother mobile scrolling"), text: zh("首頁往下滑會卡，查出三個原因：多組書籍輪播擠在同一時間建立、header 的毛玻璃效果每一格畫面都要重算、header 收合時 Safari 會重算整頁樣式。改成頁面載入後趁空檔一組一組建立輪播，手機版 header 改用純色背景，首頁的 header 收合也不再牽動整頁", "Scrolling down the home page stuttered, for three reasons: many book carousels were being built at once, the header's frosted-glass blur was recomputed on every frame, and collapsing the header made Safari recalculate styles for the whole page. Carousels are now built one at a time in the gaps after the page loads, the mobile header has a plain background, and collapsing the header on the home page no longer affects the rest of the page") },
          { icon: "server", title: zh("伺服器冷啟動", "Server cold starts"), text: zh("網站跑在 serverless 上，新開的機器要先載入程式，第一位訪客得等它準備好。原本以為是 Next.js 啟動時預先載入所有頁面造成的，實測後發現主因是處理 HTML 的套件 jsdom；改在機器啟動階段就先載入，測試站的冷啟動合計約快 1 秒", "The site runs on serverless, so a freshly started machine has to load code before it can answer its first visitor. I first suspected Next.js preloading every page at startup, but measurements pointed to jsdom, a package used to process HTML. Loading it while the machine starts up made cold starts about 1 second faster overall on staging") },
        ],
      },
      {
        type: "credit",
        title: zh("我負責的部分", "What I owned"),
        mine: [
          zh("與同事逐頁重建頁面，前後端改以 API 溝通", "Rebuilt pages with teammates, moving all data access to APIs"),
          zh("用 rewrites 把活動專案、mooInk 登入頁和看書網頁接到主網域下", "Used rewrites to serve the campaign project, the mooInk login page and the web reader from the main domain"),
          zh("身分驗證系統（見下一個作品）", "The identity system (next project)"),
          zh("效能優化：全站 HTML 瘦身、載入體積、手機捲動與冷啟動", "Performance: leaner HTML site-wide, smaller bundles, smoother mobile scrolling and faster cold starts"),
        ],
        team: zh("這是團隊專案：架構與頁面由 3 位工程師共同完成", "A team effort: three engineers share the architecture and pages"),
      },
    ],
  },

  // ───────────────────────── Readmoo：會員登入系統 ─────────────────────────
  {
    slug: "readmoo-auth",
    kind: "company",
    title: zh("會員登入系統", "Sign-in System"),
    subtitle: zh("用 AWS Amplify 接上既有的 Cognito User Pool，做出 Passkey、驗證碼、密碼都能用的多元登入", "Passkeys, one-time codes and passwords on top of an existing Cognito User Pool, built with AWS Amplify"),
    period: "2025/4 – 2026/11",
    role: zh("主導登入流程與會員中心", "Led the sign-in flow and account center"),
    tags: ["Next.js", "AWS Amplify", "Cognito", "WebAuthn", "OAuth"],
    cover: "/shots/readmoo-auth-cover.jpg",
    coverIcon: "fingerprint",
    accent: "#9b414b",
    note: zh("2025/4 開始開發，2025/8 上線。隨著會員功能增加，資料同時存在 Cognito 和後端資料庫，改 email、綁定第三方帳號都要兩邊同步，流程越來越複雜，2026/11 起改由後端 API 統一處理。這裡介紹我主導開發的 Amplify 版本", "Development began in April 2025 and launched that August. As account features grew, member data lived in both Cognito and the back-end database, so changes such as a new email or a linked account had to be synced in two places. From November 2026 the back end handles sign-in. This page covers the Amplify version I led"),
    slides: [
      {
        type: "points",
        title: zh("要解決的問題", "The problem"),
        lead: zh("使用者常忘記密碼，但每個人習慣的登入方式不一樣", "People forget passwords, and everyone prefers a different way to sign in"),
        items: [
          { icon: "fingerprint", title: zh("Passkey（WebAuthn）", "Passkeys (WebAuthn)"), text: zh("用指紋或臉部辨識登入，不用記密碼", "Sign in with a fingerprint or face, no password to remember") },
          { icon: "shield", title: zh("多種方式任選", "Choose your method"), text: zh("密碼、Email／手機驗證碼、Google、Apple、Facebook 等第三方登入", "Password, email / SMS codes, or Google, Apple, Facebook and more") },
          { icon: "user", title: zh("自己管理帳號", "Self-service account"), text: zh("在會員中心新增 Passkey、設定密碼、綁定手機和第三方帳號", "Add passkeys, set a password, verify a phone and link accounts in settings") },
        ],
      },
      {
        type: "demo",
        demo: "login",
        title: zh("登入流程：先問帳號，再選方式", "Flow: ask who, then how"),
        lead: zh("點點看！系統依帳號能用的方式排出選項：有 Passkey 就優先 Passkey；預設免密碼", "Try it: options depend on what the account supports. Passkey first if one exists; passwordless by default"),
      },
      {
        type: "gallery",
        title: zh("實際的登入頁", "The real sign-in page"),
        lead: zh("先輸入帳號，再選登入方式；第三方登入與 QR Code 也在同一頁", "Enter who you are first, then how; social and QR code sign-in live on the same page"),
        shots: [
          { src: "/shots/readmoo-signin.jpg", alt: zh("Readmoo 登入頁", "Readmoo sign-in page"), device: "desktop", caption: zh("目前線上版本（2026/11 改接後端 API 後）", "Current version, after the Nov 2026 move to a back-end API") },
          { src: "/shots/readmoo-signin-mobile.jpg", alt: zh("Readmoo 手機版登入頁", "Readmoo sign-in on mobile"), device: "mobile" },
        ],
      },
      {
        type: "points",
        title: zh("技術設計", "Technical design"),
        items: [
          { icon: "layers", title: zh("接上既有 Cognito", "Reuse the existing Cognito"), text: zh("用 Amplify Gen 2 的 referenceAuth 連到現有使用者池，會員資料不用搬家", "Amplify Gen 2 referenceAuth connects to the existing user pool, so no member data had to move") },
          { icon: "key", title: zh("選擇式免密碼流程", "Choice-based passwordless"), text: zh("Cognito USER_AUTH：先取得可用的驗證方式，再用 Passkey、Email／簡訊驗證碼或密碼確認", "Cognito USER_AUTH returns the available factors; the user confirms with a passkey, email/SMS code or password") },
          { icon: "lock", title: zh("Token 存在 Cookie", "Tokens in cookies"), text: zh("伺服器端也能判斷登入狀態，頁面渲染時就知道是誰", "The server can read the session, so pages render for the right user") },
          { icon: "device", title: zh("裝置支援偵測", "Device support checks"), text: zh("先檢查瀏覽器能不能用 Passkey，不能用就自動改走驗證碼", "Detect passkey support first and fall back to codes when it is missing") },
        ],
      },
      {
        type: "challenges",
        title: zh("遇到的挑戰", "Challenges"),
        items: [
          { title: zh("Cognito 設定摸索", "Learning Cognito's limits"), problem: zh("第一次接觸 Cognito，很多限制文件沒寫清楚，只能邊做邊發現：登入驗證碼 8 碼、註冊驗證碼 6 碼；Amplify 部署一定要用沒有 secret 的 app client；Cognito 也無法得知會員有沒有設定密碼……", "New to Cognito, with key limits the docs left unclear: sign-in codes have 8 digits but sign-up codes 6; Amplify only works with an app client that has no secret; Cognito can't tell whether a member has set a password; and more"), solution: zh("驗證碼欄位依流程切換位數；另開不帶 secret 的 app client 給 Amplify；自行加上自訂屬性記錄密碼更新時間，用來判斷有沒有密碼，並在會員中心顯示最後設定時間", "The code input switches length per flow; Amplify gets its own secret-less app client; a custom attribute records when the password was last set, so the site knows whether one exists and shows the date in account settings") },
          { title: zh("上線後的用戶回報", "Reports after launch"), problem: zh("上線後陸續收到回報：有些裝置通過支援度檢查，實際建立 Passkey 時卻失敗，錯誤訊息看不懂；Passkey 登入後畫面卡很久才跳轉；中途關掉第三方登入，回來後一直等不到登入狀態", "After launch, users reported that some devices passed the support check yet failed to create a passkey, with unclear errors, that the page hung after a passkey sign-in, and that abandoning social sign-in left them waiting forever"), solution: zh("針對這類實際操作才會出現的失敗，把錯誤整理成看得懂的提示，引導換瀏覽器或更新版本；修正登入完成但會員資料未回來的競態問題；第三方登入加上逾時處理，並擋掉重複送出的授權請求", "Turn those real-world failures into clear messages that suggest another browser or an update; fix the race between sign-in finishing and member data arriving; add a timeout to social sign-in and block duplicate authorize requests") },
          { title: zh("PChome 帳號沒有 email", "PChome accounts without email"), problem: zh("PChome 登入不提供 email，系統只能先用暫時信箱建一個帳號；如果使用者本來就有讀墨帳號，就會變成兩個帳號，在 PChome 買的書也不會出現在原本的書櫃", "PChome sign-in shares no email, so the system can only create an account with a placeholder address. Users who already have a Readmoo account end up with two, and books bought on PChome don't show up on their usual bookshelf"), solution: zh("規劃帳號啟用流程：先問有沒有讀墨帳號。有的話記下 PChome 帳號、改用讀墨帳號登入後合併；沒有的話補填 email 變成正式帳號。已綁過另一個 PChome 帳號時，引導先解除再重新綁定", "Designed an activation flow that asks whether the user already has a Readmoo account. If so, it remembers the PChome account, signs in to Readmoo and merges the two; if not, the user adds an email to make it a full account. If another PChome account is already linked, the flow guides the user to unlink it and link again") },
        ],
      },
      {
        type: "credit",
        title: zh("我負責的部分", "What I owned"),
        mine: [
          zh("Amplify 串接既有 Cognito、登入原型", "Amplify setup on the existing Cognito and the first prototype"),
          zh("登入／註冊的步驟流程與畫面", "Sign-in and sign-up step flow and screens"),
          zh("Passkey 新增、命名、刪除與支援度偵測", "Passkey add / rename / delete and support detection"),
          zh("會員中心「帳戶與安全」：密碼、手機驗證、第三方帳號綁定", "Account & security settings: password, phone verification, linked accounts"),
          zh("PChome 第三方登入與帳號合併", "PChome sign-in and account merging"),
        ],
        team: zh("與一位同事共同開發；舊站的登入同步由同事負責", "Co-built with a teammate, who owned sign-in sync with the legacy site"),
      },
    ],
  },

  // ───────────────────────── mooInk 跨裝置 SSO ─────────────────────────
  {
    slug: "mooink-sso",
    kind: "company",
    title: zh("mooInk 跨裝置 SSO", "mooInk Cross-device SSO"),
    subtitle: zh("mooInk 電子書閱讀器型號很多，用 Next.js Route Handlers 呼叫 Cognito SDK，讓每一款閱讀器共用同一個網頁登入頁", "Many mooInk e-reader models, one shared web login page, built on Next.js Route Handlers and the Cognito SDK"),
    period: "2026/2 – 2026/11",
    role: zh("設計並實作第一代登入 API", "Designed and built the first-generation login API"),
    tags: ["Next.js Route Handlers", "Cognito SDK", "OAuth 2.0", "PKCE", "AWS WAF", "CloudWatch"],
    cover: "/shots/mooink-cover.jpg",
    coverIcon: "device",
    accent: "#a9c6e2",
    note: zh("第一代 API 2026/2 上線，2026/11 由後端 OAuth 服務取代，之後我負責把登入頁接上新版 API。這裡介紹我設計的第一代 API", "The first-generation API went live in Feb 2026 and was replaced by a back-end OAuth service in Nov 2026, after which I moved the login page onto the new API. This page covers the first-generation API I designed"),
    slides: [
      {
        type: "points",
        title: zh("背景", "Background"),
        items: [
          { icon: "device", title: zh("每款閱讀器各做一套登入", "Every e-reader had its own login"), text: zh("mooInk 閱讀器有好多種型號，各自維護登入功能，改一次要改好幾份", "There are many mooInk e-reader models, each maintaining its own login, so every change was repeated") },
          { icon: "route", title: zh("統一成一個網頁登入頁", "One shared web login page"), text: zh("每款閱讀器都導到同一個網頁登入，登入完再導回來", "Every e-reader opens the same web login page and returns when done") },
          { icon: "server", title: zh("我負責登入 API", "I owned the login API"), text: zh("登入頁背後的登入、註冊、重設密碼 API，以及閱讀器最後換 token 的 API", "The sign-in, sign-up and password-reset APIs behind the page, plus the token API the e-readers call at the end") },
        ],
      },
      {
        type: "demo",
        demo: "sso",
        title: zh("SSO 流程：token 只在伺服器端換發", "SSO flow: tokens never leave the server"),
        lead: zh("按播放看一次完整流程：閱讀器只拿到一組一次性的 code", "Press play to walk through the flow: the e-reader only ever receives a one-time code"),
        notes: [
          { icon: "check", title: zh("導回網址檢查", "Redirect checks"), text: zh("只導回伺服器設定好的網址，並檢查 client_id", "Redirect only to server-configured URLs and verify the client_id") },
          { icon: "shield", title: zh("AWS WAF 流量限制", "AWS WAF rate limits"), text: zh("防止登入 API 被大量惡意請求攻擊", "Protect the login API from floods of malicious requests") },
          { icon: "bug", title: zh("CloudWatch 查 log", "CloudWatch logs"), text: zh("Serverless 環境看不到本機，靠 log 排查，token 不寫進 log", "No local machine in serverless, so debug with logs, and keep tokens out of them") },
        ],
      },
      {
        type: "gallery",
        title: zh("閱讀器上的登入頁", "The login page on the e-reader"),
        lead: zh("使用者在閱讀器上看到的畫面，背後呼叫的就是我做的登入 API", "What readers see on the e-reader; behind it, every step calls the login API I built"),
        shots: [
          { src: "/shots/mooink-signin.jpg", alt: zh("選擇登入方式", "Choosing how to sign in"), device: "mobile", caption: zh("選擇登入方式", "Choose a method") },
          { src: "/shots/mooink-email.jpg", alt: zh("輸入 email", "Entering an email"), device: "mobile", caption: zh("輸入 email", "Enter an email") },
          { src: "/shots/mooink-password.jpg", alt: zh("輸入密碼，或改用驗證碼", "Password, or switch to a one-time code"), device: "mobile", caption: zh("密碼或驗證碼", "Password or code") },
        ],
      },
      {
        type: "challenges",
        title: zh("挑戰：從做畫面到設計 API", "Challenge: from screens to API design"),
        items: [
          { title: zh("第一次設計 API", "First API design"), problem: zh("要決定 API 怎麼切：哪些給登入頁用、哪些給閱讀器用", "Deciding how to split the API: what the login page calls and what the e-readers call"), solution: zh("閱讀器只對接標準 OAuth 的 code 換 token；登入、註冊、重設密碼只給登入頁用，Cognito 的細節都留在伺服器端", "E-readers only use the standard OAuth code-for-token exchange; sign-in, sign-up and reset are for the login page alone, and Cognito details stay on the server") },
          { title: zh("安全性", "Security"), problem: zh("導向網址、惡意請求、帳號是否存在的資訊外洩，都是過去少碰的問題", "Open redirects, abusive traffic and account enumeration were new territory"), solution: zh("白名單檢查導回網址、WAF 限流、錯誤訊息不透露帳號是否存在", "Allowlisted redirects, WAF rate limits, and errors that don't reveal whether an account exists") },
          { title: zh("舊裝置限制", "Old device limits"), problem: zh("閱讀器的 WebView 很舊：跑不動 Cognito 在瀏覽器端做的密碼加密驗證（SRP），有些 CSS 也顯示不出來", "The e-reader WebView is old: it can't run Cognito's in-browser encrypted password check (SRP), and some CSS doesn't render"), solution: zh("密碼改由伺服器帶 AWS 權限向 Cognito 驗證，前端只負責送出；畫面改用舊瀏覽器支援的 CSS 寫法", "The server checks the password with Cognito using AWS credentials while the page only submits it, and the layout sticks to CSS the old browser supports") },
        ],
        takeaway: zh("收穫：從只做畫面的前端，開始完整理解認證流程、API 設計與安全性", "What I gained: from building screens to understanding auth flows, API design and security end to end"),
      },
      {
        type: "credit",
        title: zh("我負責的部分", "What I owned"),
        mine: [
          zh("登入、註冊、重設密碼、token 換發等 API", "Sign-in, sign-up, password reset and token APIs"),
          zh("安全強化：一次性 code、不透露帳號是否存在、log 去除 token、金鑰輪替", "Hardening: single-use codes, no account enumeration, token-free logs, safe key rotation"),
        ],
      },
    ],
  },

  // ───────────────────────── Readmoo 活動平台 ─────────────────────────
  {
    slug: "readmoo-events",
    kind: "company",
    title: zh("Readmoo 活動平台", "Readmoo Campaign Platform"),
    subtitle: zh("我一手建立的活動專案：獨立部署、共用主站登入，用模板快速做出投票、測驗、年度報告等活動", "A campaign platform I founded: deployed on its own, sharing the main site's login, with templates for votes, quizzes and annual reports"),
    period: "2025/11 – now",
    role: zh("專案發起人、主要開發者", "Founder and lead developer"),
    tags: ["Next.js 16", "Cache Components / PPR", "Vercel", "Google Sheets", "Lottie", "Gemini API"],
    cover: "/shots/events-collage.jpg",
    coverIcon: "sparkle",
    accent: "#ab8f36",
    slides: [
      {
        type: "stats",
        title: zh("一年多來的成果", "A year in numbers"),
        lead: zh("第一個月由我獨自建立，之後成為 3 位工程師共用的活動平台", "I built it alone in the first month; it became the campaign engine for a team of three"),
        items: [
          { value: "22+", label: zh("上線的活動", "campaigns shipped") },
          { value: "12", label: zh("我建立的活動", "campaigns I built") },
          { value: "8", label: zh("可重複使用的模板", "reusable templates") },
          { value: "4", label: zh("我建立的活動模板", "templates I built") },
        ],
      },
      {
        type: "gallery",
        title: zh("我建立的活動模板", "My templates in action"),
        lead: zh("每個活動都有自己的視覺，但共用同一套模板與登入", "Each campaign has its own look, on shared templates and the shared login"),
        shots: [
          { src: "/shots/events-tgf.jpg", alt: zh("2025 臺灣大眾小說人氣票選", "2025 Taiwan popular fiction poll"), device: "desktop", caption: zh("2025 臺灣大眾小說人氣票選（選書投票模板）", "2025 Taiwan popular fiction poll (book-voting template)") },
          { src: "/shots/events-mwtrm.jpg", alt: zh("年度推理選書", "Mystery book of the year"), device: "desktop", caption: zh("與台灣推理作家協會合作的年度推理選書（選書投票模板）", "Mystery book of the year, with the Mystery Writers of Taiwan (book-voting template)") },
          { src: "/shots/events-bubu.jpg", alt: zh("BUBU的佈局！獨步20大哉問", "BUBU's Gambit: Apex Press 20th-anniversary quiz"), device: "desktop", caption: zh("與獨步文化合作的「BUBU的佈局！獨步20大哉問」（每日測驗模板）", "Apex Press 20th-anniversary quiz (daily-quiz template)") },
          { src: "/shots/events-awards.jpg", alt: zh("讀墨年度華文大獎", "Readmoo Award of the Year"), device: "desktop", caption: zh("讀墨年度華文大獎（選作家投票模板）", "Readmoo Award of the Year (author-voting template)") },
        ],
      },
      {
        type: "gallery",
        title: zh("投票頁：分類、搜尋、書單", "Voting: categories, search, book list"),
        lead: zh("電腦和手機都能順暢投票；活動期間外會自動關閉", "Smooth voting on desktop and mobile; closes automatically outside the campaign window"),
        shots: [
          { src: "/shots/events-tgf-polling.jpg", alt: zh("投票頁的分類與票選書單", "Voting page categories and book list"), device: "desktop" },
          { src: "/shots/events-tgf-mobile.jpg", alt: zh("活動手機版", "Campaign on mobile"), device: "mobile" },
        ],
      },
      {
        type: "demo",
        demo: "events",
        title: zh("架構：獨立專案，看起來在主站裡", "Architecture: separate app, seamless under the main site"),
        lead: zh("使用者看到的是 readmoo.com/activities/…，其實由 Vercel 上的獨立專案負責", "Users see readmoo.com/activities/…, but a separate project on Vercel serves it"),
      },
      {
        type: "points",
        title: zh("活動模板", "Templates"),
        lead: zh("新活動 = 建一個資料夾 + 一份 Google Sheet + 設定開放時間", "A new campaign = one folder + one Google Sheet + an open/close time"),
        items: [
          { icon: "vote", title: zh("選書投票模板", "Book voting"), text: zh("投票對象是書，有分類、搜尋、排序。用在：臺灣大眾小說人氣票選、這本超好推年度推理選書、BL 小本本之讀者來應援", "Readers vote for books, with categories, search and sorting. Used by the Taiwan popular fiction poll, the mystery book of the year and the BL notebook campaign") },
          { icon: "user", title: zh("選作家投票模板", "Author voting"), text: zh("投票對象是作家，沿用選書投票的搜尋與排序。用在：讀墨年度華文大獎", "Readers vote for authors, reusing the book-voting search and sorting. Used by the Readmoo Award of the Year") },
          { icon: "check", title: zh("每日測驗模板", "Daily quiz"), text: zh("日曆、作答、得獎紀錄。用在：BL 大哉問、經典動漫大哉問、獨步20大哉問、哈利波特大哉問", "Calendar, answers and prizes. Used by quizzes on BL, classic anime, Apex Press's 20th anniversary and Harry Potter") },
          { icon: "chart", title: zh("年度閱讀報告模板", "Annual reading report"), text: zh("依年份參數化的個人報告，並串接 Gemini 做 AI 互動。用在：讀墨年度閱讀報告", "A year-parameterised personal report with a Gemini-powered feature. Used by the Readmoo annual reading report") },
        ],
      },
      {
        type: "points",
        title: zh("讓行銷自己更新內容", "Marketing edits content themselves"),
        items: [
          { icon: "sheet", title: zh("Google Sheets 當後台", "Google Sheets as the CMS"), text: zh("活動文字、圖片、書單都寫在試算表，行銷不用等工程排程", "Copy, images and book lists live in a spreadsheet, so marketing doesn't wait for engineers") },
          { icon: "clock", title: zh("時間到自動開放", "Opens on schedule"), text: zh("每個活動設定開始與結束時間，公司內部可以先預覽", "Each campaign has open and close times, with early preview inside the office") },
          { icon: "gauge", title: zh("快取與即時更新", "Cached yet fresh"), text: zh("Cache Components 讓頁面先出現，內容更新後依標籤重新產生", "Cache Components show the page fast; content changes revalidate by tag") },
        ],
      },
      {
        type: "credit",
        title: zh("我負責的部分", "What I owned"),
        mine: [
          zh("2025/11 建立專案：架構、存取控制、Google Sheets 串接、自動部署", "Founded the project in Nov 2025: architecture, access control, Sheets integration, CI/CD"),
          zh("建立 12 個活動，例如台北國際書展、投票、測驗、年度問卷", "Built 12 campaigns, including the Taipei book fair, votes, quizzes and the annual survey"),
          zh("選書投票、選作家投票、每日測驗、年度閱讀報告模板", "Book-voting, author-voting, daily-quiz and annual-report templates"),
          zh("安全標頭與 CSP、Partial Prefetching", "Security headers and CSP, partial prefetching"),
        ],
        team: zh("目前由 3 位工程師共同維護；我是提交次數最多的開發者", "Now maintained by three engineers; I'm the top committer"),
      },
    ],
  },

  // ───────────────────────── CRM 系統 ─────────────────────────
  {
    slug: "crm",
    kind: "company",
    title: zh("CRM 權限管理後台", "CRM Admin Console"),
    subtitle: zh("保險業合作夥伴的 CRM 後台：選單和按鈕都依使用者權限產生（公開的是展示版）", "An insurance partner CRM console where menus and buttons follow each user's permissions (public demo version)"),
    period: "2023",
    role: zh("前端開發", "Front-end"),
    tags: ["Vue 3", "TypeScript", "Vuex", "Element Plus"],
    cover: "/img/works_crm.gif",
    accent: "#3d6d99",
    links: { live: "https://daylilystudio.github.io/crm/", repo: "https://github.com/daylilystudio/crm" },
    slides: [
      {
        type: "gallery",
        title: zh("畫面", "Screens"),
        lead: zh("展示帳號：admin／1234", "Demo account: admin / 1234"),
        shots: [
          { src: "/shots/crm-login.jpg", alt: zh("登入頁與驗證碼", "Login with captcha"), device: "desktop" },
          { src: "/shots/crm-permission.jpg", alt: zh("人員權限頁", "Member permission page"), device: "desktop" },
        ],
      },
      {
        type: "points",
        title: zh("依權限產生介面", "Permission-driven UI"),
        items: [
          { icon: "key", title: zh("從 JWT 讀權限", "Permissions from the JWT"), text: zh("登入後解析 token 裡的權限樹，產生側邊選單", "Decode the permission tree in the token to build the sidebar") },
          { icon: "lock", title: zh("按鈕也看權限", "Buttons follow permissions"), text: zh("新增、編輯、刪除按鈕只在有權限時出現", "Create, edit and delete appear only when allowed") },
          { icon: "users", title: zh("人員與角色兩種授權", "Per-member and per-role"), text: zh("可以針對個人或角色設定權限", "Grant permissions to people or to roles") },
        ],
      },
      {
        type: "points",
        title: zh("技術重點", "Under the hood"),
        items: [
          { icon: "code", title: zh("型別安全的 Vue 3", "Type-safe Vue 3"), text: zh("Vuex 4 搭配 InjectionKey，provide／inject 也有型別", "Vuex 4 with an InjectionKey; typed provide / inject helpers") },
          { icon: "check", title: zh("表單驗證", "Form validation"), text: zh("身分證字號檢查碼、日期區間驗證、圖形驗證碼", "Taiwan ID checksum, date ranges and a captcha") },
          { icon: "moon", title: zh("好用的細節", "Usability details"), text: zh("深色模式、麵包屑、小螢幕自動收合側邊欄", "Dark mode, breadcrumbs, sidebar that collapses on small screens") },
        ],
      },
    ],
  },

  // ───────────────────────── 插畫品牌網站 ─────────────────────────
  {
    slug: "daylily",
    kind: "personal",
    title: zh("插畫品牌網站", "Illustration Brand Site"),
    subtitle: zh("Next.js 中英雙語，用 GSAP 讓插畫角色動起來", "Bilingual Next.js with GSAP bringing the characters to life"),
    period: "2026",
    role: zh("設計、插畫、開發一手包辦", "Design, illustration and development"),
    tags: ["Next.js 16", "next-intl", "GSAP", "Cache Components", "NextAuth"],
    cover: "/shots/daylily-home.jpg",
    accent: "#e1cd8d",
    links: { live: "https://daylily.tw" },
    slides: [
      {
        type: "gallery",
        title: zh("以插畫為主角的網站", "Illustration first"),
        shots: [
          { src: "/shots/daylily-home.jpg", alt: zh("Daylily 首頁", "Daylily home page"), device: "desktop" },
          { src: "/shots/daylily-mobile.jpg", alt: zh("Daylily 手機版首頁", "Daylily home on mobile"), device: "mobile" },
        ],
      },
      {
        type: "points",
        title: zh("做了什麼", "What I built"),
        shot: { src: "/shots/daylily-role.jpg", alt: zh("角色介紹頁", "Character page"), device: "desktop" },
        items: [
          { icon: "sparkle", title: zh("GSAP 動畫", "GSAP animation"), text: zh("首頁視差山景、漂浮的角色和花瓣", "Parallax hills, floating characters and falling petals") },
          { icon: "globe", title: zh("next-intl 多語系", "next-intl"), text: zh("繁體中文與英文切換，中文網址不加前綴", "Traditional Chinese and English; Chinese URLs stay prefix-free") },
          { icon: "image", title: zh("next/image", "next/image"), text: zh("大量插畫圖片的載入優化", "Optimized loading for many large illustrations") },
          { icon: "user", title: zh("會員互動", "Member fun"), text: zh("Google 登入後抽一隻角色，點牠會噴出粒子", "Sign in with Google to draw a character; tap it for a particle burst") },
        ],
      },
      {
        type: "challenges",
        title: zh("動態挑戰", "Animation challenges"),
        items: [
          { title: zh("圖片還沒載完，粒子就噴出來", "Particles fired before images loaded"), problem: zh("第一次點角色時，粒子和 hover 圖片還沒下載完，動畫會閃一下空白", "On the first tap, particle and hover images weren't downloaded yet, so the burst flashed blank"), solution: zh("進入會員區時就在背景預載所有角色的圖片", "Preload every character's images in the background when the member area mounts") },
          { title: zh("爆炸效果要適合各種螢幕", "A burst that fits every screen"), problem: zh("電腦上漂亮的爆炸範圍，到手機上粒子會直接飛出畫面", "A burst radius that looks right on desktop throws particles off a phone screen"), solution: zh("手機縮小爆炸半徑；粒子只用 transform 與 opacity 做動畫，結束後立刻移除元素", "Smaller radius on small screens; particles animate only transform and opacity and are removed when done") },
          { title: zh("插畫構圖跟著寬度縮放", "Illustrations that scale as one"), problem: zh("角色和山景是很多張圖疊出來的，螢幕一變寬窄位置就跑掉", "Characters and hills are layered images that drift apart as the width changes"), solution: zh("用 container query 單位（cqw）設定位置和大小，整個構圖等比例縮放", "Position and size them in container-query units (cqw) so the whole scene scales together") },
        ],
      },
    ],
  },

  // ───────────────────────── Meow Forest 電商 ─────────────────────────
  {
    slug: "meow-forest",
    kind: "personal",
    title: zh("貓用品電商", "Cat Supplies Shop"),
    subtitle: zh("有個性的貓用品商店：完整購物流程加上自己的管理後台", "A cat-supplies shop with personality: full checkout flow plus its own admin"),
    period: "2023",
    role: zh("UI 設計與前端開發", "UI design and front-end"),
    tags: ["Vue 3", "Pinia", "Tailwind CSS", "naive-ui", "Swiper"],
    cover: "/img/works_meowforest.jpg",
    accent: "#ab8f36",
    links: { live: "https://daylilystudio.github.io/meowforest", repo: "https://github.com/daylilystudio/meowforest" },
    slides: [
      {
        type: "gallery",
        title: zh("畫面", "Screens"),
        shots: [
          { src: "/shots/meowforest-home.jpg", alt: zh("首頁", "Home page"), device: "desktop" },
          { src: "/shots/meowforest-mobile.jpg", alt: zh("手機版首頁", "Home on mobile"), device: "mobile" },
        ],
      },
      {
        type: "points",
        title: zh("功能", "Features"),
        shot: { src: "/shots/meowforest-list.jpg", alt: zh("商品列表", "Product list"), device: "desktop" },
        items: [
          { icon: "cart", title: zh("完整購物流程", "Full purchase flow"), text: zh("購物車 → 結帳 → 付款，三步驟進度條與優惠券", "Cart → checkout → payment, with a progress bar and coupons") },
          { icon: "heart", title: zh("收藏與小互動", "Favourites and delight"), text: zh("收藏存在 localStorage；加入購物車時圖示會晃動", "Favourites in localStorage; the cart icon wiggles when you add an item") },
          { icon: "tools", title: zh("管理後台", "Admin"), text: zh("商品、訂單、優惠券管理，上傳圖片有進度條", "Products, orders and coupons, with upload progress") },
        ],
      },
      {
        type: "points",
        title: zh("技術重點", "Under the hood"),
        items: [
          { icon: "layers", title: zh("Pinia 狀態管理", "Pinia store"), text: zh("快取商品、購物車與載入狀態", "Caches products, cart and loading state") },
          { icon: "plug", title: zh("Axios 攔截器", "Axios interceptors"), text: zh("自動帶入登入 token，錯誤集中處理", "Attach the auth token automatically and handle errors in one place") },
          { icon: "rocket", title: zh("部署後不壞掉", "Safe after redeploys"), text: zh("新版上線後舊的程式片段載入失敗時，自動重新整理一次", "If an old code chunk fails to load after a deploy, reload once automatically") },
          { icon: "reset", title: zh("持續維護", "Kept up to date"), text: zh("2026 年升級 Tailwind 4、ESLint 10、Vite 與相依套件", "Upgraded to Tailwind 4, ESLint 10, Vite and dependencies in 2026") },
        ],
      },
    ],
  },

  // ───────────────────────── 口罩地圖 ─────────────────────────
  {
    slug: "mask-map",
    kind: "personal",
    title: zh("台灣口罩地圖", "Taiwan Mask Map"),
    subtitle: zh("疫情期間找附近還有口罩的藥局：從設計稿到地圖互動一手完成", "Find nearby pharmacies with masks in stock during COVID, from Figma to map interactions"),
    period: "2022",
    role: zh("UI 設計與前端開發", "UI design and front-end"),
    tags: ["Vue 3", "Mapbox GL JS", "Turf.js", "Tailwind CSS", "Figma"],
    cover: "/img/works_mask.jpg",
    coverPosition: "top",
    accent: "#9b414b",
    links: { live: "https://daylilystudio.github.io/maskmap", repo: "https://github.com/daylilystudio/maskmap" },
    slides: [
      {
        type: "gallery",
        title: zh("畫面", "Screens"),
        shots: [
          { src: "/shots/maskmap-home.jpg", alt: zh("地圖與藥局列表", "Map and pharmacy list"), device: "desktop" },
          { src: "/shots/maskmap-mobile.jpg", alt: zh("手機版", "Mobile"), device: "mobile" },
        ],
      },
      {
        type: "points",
        title: zh("功能", "Features"),
        items: [
          { icon: "map", title: zh("5 公里內、由近到遠", "Within 5 km, nearest first"), text: zh("用 Turf.js 計算距離；不允許定位時改顯示前 50 間", "Turf.js distances; shows the first 50 when location is denied") },
          { icon: "route", title: zh("地圖與列表連動", "Map and list in sync"), text: zh("點卡片地圖飛過去並開啟資訊；點地標列表捲到那張卡", "Tap a card to fly the map there; tap a marker to scroll to its card") },
          { icon: "palette", title: zh("顏色看庫存", "Stock at a glance"), text: zh("充足、偏少、沒有三種顏色，卡片和地標一致", "Plenty, low and none use the same colours on cards and markers") },
          { icon: "heart", title: zh("搜尋與收藏", "Search and favourites"), text: zh("依名稱、縣市篩選，常去的藥局可以加星號", "Filter by name or county and star your usual pharmacies") },
        ],
      },
    ],
  },
];

export const workBySlug = (slug?: string) => works.find((w) => w.slug === slug);
