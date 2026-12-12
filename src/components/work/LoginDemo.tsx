// 登入流程互動示範（重新做的示意，不是公司程式碼）
// 左邊是登入畫面，右邊顯示每一步對應的 Amplify Auth 呼叫，面試時可以邊點邊講
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLang, type L } from "../../lib/i18n";
import Icon, { type IconName } from "../Icon";

type Method = "WEB_AUTHN" | "EMAIL_OTP" | "SMS_OTP" | "PASSWORD";
type Step = "username" | "options" | "WEB_AUTHN" | "EMAIL_OTP" | "SMS_OTP" | "PASSWORD" | "done";
type Account = { id: string; label: L; methods: Method[] };

const ACCOUNTS: Account[] = [
  { id: "lily@example.com", label: { zh: "有 Passkey 的帳號", en: "Has a passkey" }, methods: ["WEB_AUTHN", "EMAIL_OTP", "PASSWORD"] },
  { id: "reader@example.com", label: { zh: "只有 Email 的帳號", en: "Email only" }, methods: ["EMAIL_OTP"] },
  { id: "0912-345-678", label: { zh: "手機＋密碼的帳號", en: "Phone + password" }, methods: ["SMS_OTP", "PASSWORD"] },
];

const METHOD: Record<Method, { icon: IconName; label: L }> = {
  WEB_AUTHN: { icon: "fingerprint", label: { zh: "使用 Passkey 登入", en: "Sign in with a passkey" } },
  EMAIL_OTP: { icon: "mail", label: { zh: "寄送 Email 驗證碼", en: "Email me a code" } },
  SMS_OTP: { icon: "device", label: { zh: "寄送簡訊驗證碼", en: "Text me a code" } },
  PASSWORD: { icon: "key", label: { zh: "使用密碼登入", en: "Use my password" } },
};

/** 帳號只有一種方式就直接進去；有 Passkey 就先試 Passkey；其他讓使用者選 */
const firstStep = (a: Account): Step => (a.methods.includes("WEB_AUTHN") ? "WEB_AUTHN" : a.methods.length === 1 ? a.methods[0] : "options");

export default function LoginDemo() {
  const { t } = useLang();
  const [account, setAccount] = useState(ACCOUNTS[0]);
  const [step, setStep] = useState<Step>("username");
  const [log, setLog] = useState<string[]>([]);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);

  const reset = (a = account) => { setAccount(a); setStep("username"); setLog([]); setCode(""); setBusy(false); };
  const add = (...lines: string[]) => setLog((l) => [...l, ...lines]);

  const submitUser = () => {
    add(`signIn({ username, options: { authFlowType: "USER_AUTH" } })`, `→ nextStep: CONTINUE_SIGN_IN_WITH_FIRST_FACTOR_SELECTION`, `   availableChallenges: [${account.methods.join(", ")}]`);
    const next = firstStep(account);
    if (next !== "options") add(`confirmSignIn({ challengeResponse: "${next}" })`);
    setStep(next);
  };
  const choose = (m: Method) => { add(`confirmSignIn({ challengeResponse: "${m}" })`); setStep(m); };
  const finish = () => {
    setBusy(true);
    setTimeout(() => { add(`→ isSignedIn: true  (tokens → cookies)`); setStep("done"); setBusy(false); }, 900);
  };

  // 驗證碼自動輸入的示範動畫
  useEffect(() => {
    if (step !== "EMAIL_OTP" && step !== "SMS_OTP") return;
    setCode("");
    const target = "482916";
    let i = 0;
    const id = setInterval(() => { i++; setCode(target.slice(0, i)); if (i >= target.length) clearInterval(id); }, 260);
    return () => clearInterval(id);
  }, [step]);

  const back = <button onClick={() => setStep("options")} className="mt-4 text-sm font-bold text-teal hover:underline">{t({ zh: "改用其他方式", en: "Use another method" })}</button>;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
      {/* 示範帳號切換 */}
      <div className="lg:col-span-2 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-muted">{t({ zh: "換個帳號試試：", en: "Try an account:" })}</span>
        {ACCOUNTS.map((a) => (
          <button key={a.id} onClick={() => reset(a)} className={`rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition ${a.id === account.id ? "bg-ink text-white ring-ink" : "bg-white ring-ink/15 hover:ring-teal"}`}>
            {t(a.label)}
          </button>
        ))}
      </div>

      {/* 登入畫面 */}
      <div className="min-h-[380px] rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-ink/5 md:p-8">
        <p className="flex items-center gap-2 text-sm font-bold text-teal"><Icon name="lock" className="size-4" />{t({ zh: "會員登入", en: "Member sign-in" })}</p>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} className="mt-5">
            {step === "username" && (
              <>
                <h3 className="text-2xl font-bold">{t({ zh: "登入", en: "Sign in" })}</h3>
                <label className="mt-5 block text-sm text-muted">{t({ zh: "電子郵件或手機號碼", en: "Email or phone" })}
                  <input readOnly value={account.id} className="mt-1 w-full rounded-xl border border-ink/15 px-4 py-3 text-ink" />
                </label>
                <button onClick={submitUser} className="mt-4 w-full rounded-full bg-teal py-3 font-bold text-white transition hover:bg-ink">{t({ zh: "下一步", en: "Next" })}</button>
                <div className="my-4 flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-ink/10" />{t({ zh: "或", en: "or" })}<span className="h-px flex-1 bg-ink/10" /></div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  {["Google", "Apple", "Facebook"].map((p) => <span key={p} className="rounded-full py-2 text-center ring-1 ring-ink/15">{p}</span>)}
                </div>
              </>
            )}
            {step === "options" && (
              <>
                <h3 className="text-2xl font-bold">{t({ zh: "選擇登入方式", en: "Choose a method" })}</h3>
                <p className="mt-1 text-sm text-muted">{account.id}</p>
                <ul className="mt-5 grid gap-2">
                  {account.methods.map((m) => (
                    <li key={m}>
                      <button onClick={() => choose(m)} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-medium ring-1 ring-ink/15 transition hover:bg-mint hover:ring-teal">
                        <Icon name={METHOD[m].icon} className="size-5 text-teal" />{t(METHOD[m].label)}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {step === "WEB_AUTHN" && (
              <div className="text-center">
                <motion.span animate={busy ? { scale: [1, 1.12, 1] } : {}} transition={{ repeat: Infinity, duration: 0.8 }} className="mx-auto grid size-24 place-items-center rounded-full bg-teal-soft text-teal">
                  <Icon name="fingerprint" className="size-12" />
                </motion.span>
                <h3 className="mt-4 text-xl font-bold">{t({ zh: "用 Passkey 登入", en: "Sign in with your passkey" })}</h3>
                <p className="mt-1 text-sm text-muted">{t({ zh: "使用指紋或臉部辨識，不用輸入密碼", en: "Use your fingerprint or face, no password needed" })}</p>
                <button onClick={finish} disabled={busy} className="mt-5 w-full rounded-full bg-teal py-3 font-bold text-white transition hover:bg-ink disabled:opacity-60">
                  {busy ? t({ zh: "驗證中…", en: "Verifying…" }) : t({ zh: "驗證", en: "Verify" })}
                </button>
                {account.methods.length > 1 && back}
              </div>
            )}
            {(step === "EMAIL_OTP" || step === "SMS_OTP") && (
              <>
                <h3 className="text-2xl font-bold">{t({ zh: "輸入驗證碼", en: "Enter the code" })}</h3>
                <p className="mt-1 text-sm text-muted">{t(step === "EMAIL_OTP" ? { zh: "驗證碼已寄到你的信箱", en: "We emailed you a code" } : { zh: "驗證碼已傳到你的手機", en: "We texted you a code" })}</p>
                <div className="mt-5 grid grid-cols-6 gap-2" aria-label="code">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className={`grid aspect-square place-items-center rounded-xl text-xl font-bold ring-1 ${code[i] ? "bg-mint ring-teal" : "ring-ink/15"}`}>{code[i] ?? ""}</span>
                  ))}
                </div>
                <button onClick={finish} disabled={busy || code.length < 6} className="mt-5 w-full rounded-full bg-teal py-3 font-bold text-white transition hover:bg-ink disabled:opacity-50">
                  {busy ? t({ zh: "驗證中…", en: "Verifying…" }) : t({ zh: "登入", en: "Sign in" })}
                </button>
                {account.methods.length > 1 && back}
              </>
            )}
            {step === "PASSWORD" && (
              <>
                <h3 className="text-2xl font-bold">{t({ zh: "輸入密碼", en: "Enter your password" })}</h3>
                <input readOnly type="password" value="password" className="mt-5 w-full rounded-xl border border-ink/15 px-4 py-3" aria-label="password" />
                <button onClick={finish} disabled={busy} className="mt-4 w-full rounded-full bg-teal py-3 font-bold text-white transition hover:bg-ink disabled:opacity-60">
                  {busy ? t({ zh: "驗證中…", en: "Verifying…" }) : t({ zh: "登入", en: "Sign in" })}
                </button>
                {back}
              </>
            )}
            {step === "done" && (
              <div className="py-6 text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="mx-auto grid size-20 place-items-center rounded-full bg-orange text-white">
                  <Icon name="check" className="size-10" strokeWidth={3} />
                </motion.span>
                <h3 className="mt-4 text-2xl font-bold">{t({ zh: "登入成功", en: "You're in" })}</h3>
                <button onClick={() => reset()} className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-teal hover:underline"><Icon name="reset" className="size-4" />{t({ zh: "再試一次", en: "Try again" })}</button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 對應的 API 呼叫 */}
      <div className="flex min-h-[380px] flex-col rounded-[2rem] bg-ink p-6 font-mono text-sm text-white/80 shadow-2xl md:p-8">
        <p className="mb-4 font-sans text-sm font-bold text-teal-light">{t({ zh: "背後的 Amplify Auth 呼叫", en: "What Amplify Auth is doing" })}</p>
        {log.length === 0 && <p className="font-sans text-white/40">{t({ zh: "按「下一步」開始", en: "Press “Next” to start" })}</p>}
        <ol className="space-y-1.5 overflow-x-auto">
          {log.map((l, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={`whitespace-pre ${l.startsWith("→") || l.startsWith("   ") ? "text-teal-light" : "text-white"}`}>{l}</motion.li>
          ))}
        </ol>
        <p className="mt-auto pt-6 font-sans text-xs leading-relaxed text-white/40">
          {t({ zh: "示意畫面：依實際流程重新製作，不含公司程式碼", en: "Illustrative recreation of the real flow; no company code" })}
        </p>
      </div>
    </div>
  );
}
