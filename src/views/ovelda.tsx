import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import Eprona from "@/panels/eprona";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const ENTITY_TIMER_KEY = "px_entity_start";
const ENTITY_TOTAL_MS = 5000;

const Ovelda = () => {
  const navigate = useNavigate();

  const resolveStart = () => {
    const saved = localStorage.getItem(ENTITY_TIMER_KEY);
    if (saved) return parseInt(saved, 10);
    const now = Date.now();
    localStorage.setItem(ENTITY_TIMER_KEY, now.toString());
    return now;
  };

  const t0 = resolveStart();
  const elapsed = Date.now() - t0;
  const initPct = Math.min(100, (elapsed / ENTITY_TOTAL_MS) * 100);

  const [pct, setPct] = useState(initPct);

  useEffect(() => {
    if (elapsed >= ENTITY_TOTAL_MS) {
      localStorage.removeItem(ENTITY_TIMER_KEY);
      navigate('/login');
      return;
    }

    const left = ENTITY_TOTAL_MS - elapsed;

    const ticker = setInterval(() => {
      const now = Date.now();
      const total = now - t0;
      const next = Math.min(100, (total / ENTITY_TOTAL_MS) * 100);
      setPct(next);

      if (next >= 100) clearInterval(ticker);
    }, 100);

    const redirector = setTimeout(() => {
      clearInterval(ticker);
      localStorage.removeItem(ENTITY_TIMER_KEY);
      navigate('/login');
    }, left);

    return () => {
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

          <h1 className="text-xl font-semibold text-foreground mb-8 animate-fade-in">
            מאמת את פרטי העסק. תועבר/י לשלב ההתחברות להשלמת הבקשה.
          </h1>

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

export default Ovelda;
