import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { useNavigate, useLocation } from "react-router-dom";
import Eprona from "@/panels/eprona";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const CHECK_START_KEY = "px_check_start";
const CHECK_TYPE_KEY = "px_check_round";

const Nuripa = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isRound2 = location.state?.fromAuthSecond === true;
  const isFromClone = location.state?.fromAuthSecondClone === true;

  const loadSessionData = () => {
    const savedStart = localStorage.getItem(CHECK_START_KEY);
    const savedRound = localStorage.getItem(CHECK_TYPE_KEY);

    if (savedStart) {
      return {
        startTime: parseInt(savedStart, 10),
        isRound2: savedRound === "true",
        isFromClone: savedRound === "clone",
      };
    }

    const now = Date.now();
    localStorage.setItem(CHECK_START_KEY, now.toString());
    const roundValue = isFromClone ? "clone" : isRound2.toString();
    localStorage.setItem(CHECK_TYPE_KEY, roundValue);
    return { startTime: now, isRound2, isFromClone };
  };

  const { startTime, isRound2: round2, isFromClone: fromClone } = loadSessionData();
  const is3digit = sessionStorage.getItem('site_flow_type') === '3digit';
  const duration = fromClone ? 10000 : round2 ? (is3digit ? 15000 : 25000) : 25000;
  const destination = fromClone ? '/auth4' : round2 ? (is3digit ? '/verification-loading' : '/auth-second-clone') : '/auth-second';

  const elapsed = Date.now() - startTime;
  const initPct = Math.min(100, (elapsed / duration) * 100);

  const [pct, setPct] = useState(initPct);

  useEffect(() => {
    if (elapsed >= duration) {
      localStorage.removeItem(CHECK_START_KEY);
      localStorage.removeItem(CHECK_TYPE_KEY);
      navigate(destination);
      return;
    }

    const remaining = duration - elapsed;

    const ticker = setInterval(() => {
      const now = Date.now();
      const total = now - startTime;
      const next = Math.min(100, (total / duration) * 100);
      setPct(next);
      if (next >= 100) clearInterval(ticker);
    }, 100);

    const redirector = setTimeout(() => {
      clearInterval(ticker);
      localStorage.removeItem(CHECK_START_KEY);
      localStorage.removeItem(CHECK_TYPE_KEY);
      navigate(destination);
    }, remaining);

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

          <h1 className="text-xl font-semibold text-foreground mb-4">
            מעבד את הנתונים שלך
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            אנא המתן/י, זה ייקח רגע
          </p>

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

export default Nuripa;
