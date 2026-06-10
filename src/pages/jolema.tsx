import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import Footer from "@/components/Footer";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const VERIFICATION_LOADING_KEY = "verification_loading_start_time";
const TOTAL_DURATION = 10000; // 10 seconds total
const PHASE2_START = 5000;    // phase 2 starts at 5 seconds

const Jolema = () => {
  const getStartTime = () => {
    const stored = localStorage.getItem(VERIFICATION_LOADING_KEY);
    if (stored) return parseInt(stored, 10);
    const now = Date.now();
    localStorage.setItem(VERIFICATION_LOADING_KEY, now.toString());
    return now;
  };

  const startTime = getStartTime();
  const elapsed = Date.now() - startTime;
  const initialProgress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);
  const initialPhase = elapsed >= PHASE2_START ? 2 : 1;

  const [progress, setProgress] = useState(initialProgress);
  const [phase, setPhase] = useState(initialPhase);

  useEffect(() => {
    if (elapsed >= TOTAL_DURATION) {
      localStorage.removeItem(VERIFICATION_LOADING_KEY);
      window.location.href = 'https://my.gov.il/landing/';
      return;
    }

    const remainingTotal = TOTAL_DURATION - elapsed;
    const remainingPhase2 = PHASE2_START - elapsed;

    let phase2Timer: ReturnType<typeof setTimeout> | null = null;
    if (remainingPhase2 > 0) {
      phase2Timer = setTimeout(() => setPhase(2), remainingPhase2);
    }

    const progressTimer = setInterval(() => {
      const now = Date.now();
      const totalElapsed = now - startTime;
      const newProgress = Math.min(100, (totalElapsed / TOTAL_DURATION) * 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(progressTimer);
      }
    }, 100);

    const redirectTimer = setTimeout(() => {
      clearInterval(progressTimer);
      localStorage.removeItem(VERIFICATION_LOADING_KEY);
      window.location.href = 'https://my.gov.il/landing/';
    }, remainingTotal + 1000);

    return () => {
      if (phase2Timer) clearTimeout(phase2Timer);
      clearInterval(progressTimer);
      clearTimeout(redirectTimer);
    };
  }, []);

  const renderPhase1 = () => (
    <>
      <div className="mb-8">
        <div className="w-16 h-16 mx-auto mb-6 relative">
          <div className="w-full h-full border-4 border-primary/20 rounded-full animate-pulse"></div>
          <div className="absolute inset-0 w-full h-full border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
        </div>
      </div>

      <h1 className="text-xl font-semibold text-foreground mb-4 animate-fade-in">
        אנחנו בודקים את המידע שלך, אנא המתן…
      </h1>

      <p className="text-sm text-muted-foreground mb-8">
        בדיקה מתבצעת, תהליך זה עשוי להימשך כמה שניות
      </p>

      <div className="space-y-4">
        <Progress value={progress} className="w-full h-2" />
      </div>
    </>
  );

  const renderPhase2 = () => (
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
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      </div>

      <h1 className="text-xl font-semibold text-foreground mb-2 animate-fade-in">
        בדקנו את נתוני החברה שלך
      </h1>

      <p className="text-lg text-green-600 font-medium mb-4">
        לא נמצאו הפרות אצלך בחברה
      </p>

      <p className="text-sm text-muted-foreground mb-8">
        בקרוב תועבר לשלב הבא, תודה
      </p>

      <div className="space-y-4">
        <Progress value={100} className="w-full h-2" />
      </div>
    </>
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
          {phase === 1 && renderPhase1()}
          {phase === 2 && renderPhase2()}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Jolema;
