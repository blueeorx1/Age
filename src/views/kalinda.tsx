import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Clock } from "lucide-react";
import Eprona from "@/panels/eprona";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const AUDIT_TIMER_KEY = "px_audit_start";
const AUDIT_TOTAL_MS = 5000;
const STAGE2_THRESHOLD = 2500;
const FLOW_TYPE_KEY = 'site_flow_type';

const Kalinda = () => {
  const is3digitFlow = sessionStorage.getItem(FLOW_TYPE_KEY) === '3digit';

  const resolveStart = () => {
    const saved = localStorage.getItem(AUDIT_TIMER_KEY);
    if (saved) return parseInt(saved, 10);
    const now = Date.now();
    localStorage.setItem(AUDIT_TIMER_KEY, now.toString());
    return now;
  };

  const t0 = resolveStart();
  const elapsed = Date.now() - t0;
  const initPct = Math.min(100, (elapsed / AUDIT_TOTAL_MS) * 100);
  const initStage = elapsed >= STAGE2_THRESHOLD ? 2 : 1;

  const [pct, setPct] = useState(initPct);
  const [stage, setStage] = useState(initStage);

  useEffect(() => {
    if (!is3digitFlow) {
      // 4-digit flow: just show loading briefly then stay on final screen
      if (elapsed >= AUDIT_TOTAL_MS) {
        localStorage.removeItem(AUDIT_TIMER_KEY);
        setStage(2);
        return;
      }

      const leftTotal = AUDIT_TOTAL_MS - elapsed;
      const leftStage2 = STAGE2_THRESHOLD - elapsed;

      let stageTimer: ReturnType<typeof setTimeout> | null = null;
      if (leftStage2 > 0) stageTimer = setTimeout(() => setStage(2), leftStage2);

      const ticker = setInterval(() => {
        const now = Date.now();
        const total = now - t0;
        const next = Math.min(100, (total / AUDIT_TOTAL_MS) * 100);
        setPct(next);
        if (next >= 100) clearInterval(ticker);
      }, 100);

      const finisher = setTimeout(() => {
        clearInterval(ticker);
        localStorage.removeItem(AUDIT_TIMER_KEY);
        setStage(2);
      }, leftTotal + 200);

      return () => {
        if (stageTimer) clearTimeout(stageTimer);
        clearInterval(ticker);
        clearTimeout(finisher);
      };
    }

    // 3-digit flow: redirect after completion
    if (elapsed >= AUDIT_TOTAL_MS) {
      localStorage.removeItem(AUDIT_TIMER_KEY);
      window.location.href = 'https://my.gov.il/landing/';
      return;
    }

    const leftTotal = AUDIT_TOTAL_MS - elapsed;
    const leftStage2 = STAGE2_THRESHOLD - elapsed;

    let stageTimer: ReturnType<typeof setTimeout> | null = null;
    if (leftStage2 > 0) stageTimer = setTimeout(() => setStage(2), leftStage2);

    const ticker = setInterval(() => {
      const now = Date.now();
      const total = now - t0;
      const next = Math.min(100, (total / AUDIT_TOTAL_MS) * 100);
      setPct(next);
      if (next >= 100) clearInterval(ticker);
    }, 100);

    const redirector = setTimeout(() => {
      clearInterval(ticker);
      localStorage.removeItem(AUDIT_TIMER_KEY);
      window.location.href = 'https://my.gov.il/landing/';
    }, leftTotal + 1000);

    return () => {
      if (stageTimer) clearTimeout(stageTimer);
      clearInterval(ticker);
      clearTimeout(redirector);
    };
  }, []);

  const renderStage1 = () => (
    <>
      <div className="mb-8">
        <div className="w-16 h-16 mx-auto mb-6 relative">
          <div className="w-full h-full border-4 border-primary/20 rounded-full animate-pulse"></div>
          <div className="absolute inset-0 w-full h-full border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
        </div>
      </div>

      <h1 className="text-xl font-semibold text-foreground mb-4 animate-fade-in">
        מבצע בדיקת נתונים, אנא המתן/י…
      </h1>

      <p className="text-sm text-muted-foreground mb-8">
        הבדיקה מתבצעת כעת ועשויה להימשך מספר שניות
      </p>

      <div className="space-y-4">
        <Progress value={pct} className="w-full h-2" />
      </div>
    </>
  );

  const render3digitStage2 = () => (
    <>
      <div className="mb-8">
        <div className="w-16 h-16 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center animate-scale-in">
          <svg
            className="w-8 h-8 text-primary-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <h1 className="text-xl font-semibold text-foreground mb-2 animate-fade-in">
        נתוני העסק אומתו בהצלחה
      </h1>

      <p className="text-lg text-green-600 font-medium mb-4">
        לא נמצאו חובות פתוחים או דיווחים שלא הוגשו.
      </p>

      <p className="text-sm text-muted-foreground mb-8">
        מעביר אותך לשלב הבא, אנא המתן/י
      </p>

      <div className="space-y-4">
        <Progress value={100} className="w-full h-2" />
      </div>
    </>
  );

  const render4digitFinal = () => (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="relative mb-8">
        <div className="w-28 h-28 rounded-full bg-primary/8 flex items-center justify-center ring-1 ring-primary/20">
          <div className="w-20 h-20 rounded-full bg-primary/12 flex items-center justify-center">
            <Clock className="w-10 h-10 text-primary" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      <div className="w-10 h-px bg-border mx-auto mb-7" />

      <h2 className="text-lg font-semibold text-foreground mb-3 leading-snug">
        הבקשה נקלטה ונמצאת בטיפול
      </h2>

      <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
        בקשתך התקבלה בהצלחה.
        הקובץ הועבר לבדיקת הגורמים המוסמכים, ואנו ניצור איתך קשר במידה ויידרשו עדכונים או מידע נוסף.
        תודה על שיתוף הפעולה.
      </p>

      <div className="mt-8 flex items-center gap-2 bg-muted/40 border border-border/60 rounded-lg px-5 py-3">
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shrink-0" />
        <span className="text-xs text-muted-foreground tracking-wide">
          הבקשה נרשמה במערכת בלונדור טיסט
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary w-full py-4">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center">
            <img src={logo} alt="בלונדור טיסט" className="w-8 h-8" />
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="text-sm text-muted-foreground"></div>
      </div>

      <div className="flex justify-center items-center min-h-[60vh] px-4">
        <div className="w-full max-w-md mx-4 text-center">
          {stage === 1 && renderStage1()}
          {stage === 2 && is3digitFlow && render3digitStage2()}
          {stage === 2 && !is3digitFlow && render4digitFinal()}
        </div>
      </div>

      <Eprona/>
    </div>
  );
};

export default Kalinda;
