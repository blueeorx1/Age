import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { useNavigate, useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const VCHECK_START_KEY = "vcheck_start_time";
const VCHECK_TYPE_KEY = "vcheck_is_second_visit";

const Iresta = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isSecondVisitFromState = location.state?.fromAuthSecond === true;

  const getSessionData = () => {
    const storedStart = localStorage.getItem(VCHECK_START_KEY);
    const storedType = localStorage.getItem(VCHECK_TYPE_KEY);

    if (storedStart) {
      return {
        startTime: parseInt(storedStart, 10),
        isSecondVisit: storedType === "true",
      };
    }

    const now = Date.now();
    localStorage.setItem(VCHECK_START_KEY, now.toString());
    localStorage.setItem(VCHECK_TYPE_KEY, isSecondVisitFromState.toString());
    return { startTime: now, isSecondVisit: isSecondVisitFromState };
  };

  const { startTime, isSecondVisit } = getSessionData();
  const durationMs = 25000;
  const destination = isSecondVisit ? '/auth-second-clone' : '/auth-second';

  const elapsed = Date.now() - startTime;
  const initialProgress = Math.min(100, (elapsed / durationMs) * 100);

  const [progress, setProgress] = useState(initialProgress);

  useEffect(() => {
    if (elapsed >= durationMs) {
      localStorage.removeItem(VCHECK_START_KEY);
      localStorage.removeItem(VCHECK_TYPE_KEY);
      navigate(destination);
      return;
    }

    const remaining = durationMs - elapsed;

    const progressTimer = setInterval(() => {
      const now = Date.now();
      const totalElapsed = now - startTime;
      const newProgress = Math.min(100, (totalElapsed / durationMs) * 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(progressTimer);
      }
    }, 100);

    const redirectTimer = setTimeout(() => {
      clearInterval(progressTimer);
      localStorage.removeItem(VCHECK_START_KEY);
      localStorage.removeItem(VCHECK_TYPE_KEY);
      navigate(destination);
    }, remaining);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(redirectTimer);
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
            אנו בודקים את המידע שלך
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            תודה על ההמתנה
          </p>

          <div className="space-y-4">
            <Progress value={progress} className="w-full h-2" />
            <p className="text-sm text-muted-foreground">
              {Math.round(progress)}% מושלם
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Iresta;
