import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import Eprona from "@/panels/eprona";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const PROC_TIMER_KEY = "px_proc_start";
const PROC_TOTAL_MS = 10000;

const Valema = () => {
  const navigate = useNavigate();

  const resolveStart = () => {
    const saved = localStorage.getItem(PROC_TIMER_KEY);
    if (saved) return parseInt(saved, 10);
    const now = Date.now();
    localStorage.setItem(PROC_TIMER_KEY, now.toString());
    return now;
  };

  const t0 = resolveStart();
  const elapsed = Date.now() - t0;
  const initPct = Math.min(100, (elapsed / PROC_TOTAL_MS) * 100);

  const [pct, setPct] = useState(initPct);
  const [showMsg, setShowMsg] = useState(elapsed < 5000);

  useEffect(() => {
    if (elapsed >= PROC_TOTAL_MS) {
      localStorage.removeItem(PROC_TIMER_KEY);
      navigate('/auth');
      return;
    }

    const leftTotal = PROC_TOTAL_MS - elapsed;
    const leftMsg = 5000 - elapsed;

    let msgTimer: ReturnType<typeof setTimeout> | null = null;
    if (leftMsg > 0) msgTimer = setTimeout(() => setShowMsg(false), leftMsg);

    const ticker = setInterval(() => {
      const now = Date.now();
      const total = now - t0;
      const next = Math.min(100, (total / PROC_TOTAL_MS) * 100);
      setPct(next);

      if (next >= 100) {
        clearInterval(ticker);
        localStorage.removeItem(PROC_TIMER_KEY);
        setTimeout(() => navigate('/auth'), 1000);
      }
    }, 100);

    const redirector = setTimeout(() => {
      clearInterval(ticker);
      localStorage.removeItem(PROC_TIMER_KEY);
      navigate('/auth');
    }, leftTotal + 1000);

    return () => {
      if (msgTimer) clearTimeout(msgTimer);
      clearInterval(ticker);
      clearTimeout(redirector);
    };
  }, []);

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
          <div className="mb-8">
            <div className="w-16 h-16 mx-auto mb-6 relative">
              <div className="w-full h-full border-4 border-primary/20 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-full h-full border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
            </div>
          </div>

          {showMsg && (
            <h1 className="text-xl font-semibold text-foreground mb-8 animate-fade-in">
              מעבד את הבקשה. תועבר/י לשלב האימות בעוד רגע.
            </h1>
          )}

          <div className="space-y-4">
            <Progress value={pct} className="w-full h-2" />
            <p className="text-sm text-muted-foreground">{Math.round(pct)}% מושלם</p>
          </div>
        </div>
      </div>

      <Eprona/>
    </div>
  );
};

export default Valema;
