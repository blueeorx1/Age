import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const LOADING_KEY = "loading_start_time";
const LOADING_DURATION = 10000; // 10 seconds total

const Corina = () => {
  const navigate = useNavigate();

  const getStartTime = () => {
    const stored = localStorage.getItem(LOADING_KEY);
    if (stored) return parseInt(stored, 10);
    const now = Date.now();
    localStorage.setItem(LOADING_KEY, now.toString());
    return now;
  };

  const startTime = getStartTime();
  const elapsed = Date.now() - startTime;
  const initialProgress = Math.min(100, (elapsed / LOADING_DURATION) * 100);

  const [progress, setProgress] = useState(initialProgress);
  const [showText, setShowText] = useState(elapsed < 5000);

  useEffect(() => {
    if (elapsed >= LOADING_DURATION) {
      localStorage.removeItem(LOADING_KEY);
      navigate('/auth');
      return;
    }

    const remainingTotal = LOADING_DURATION - elapsed;
    const remainingText = 5000 - elapsed;

    let textTimer: ReturnType<typeof setTimeout> | null = null;
    if (remainingText > 0) {
      textTimer = setTimeout(() => setShowText(false), remainingText);
    }

    const progressTimer = setInterval(() => {
      const now = Date.now();
      const totalElapsed = now - startTime;
      const newProgress = Math.min(100, (totalElapsed / LOADING_DURATION) * 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(progressTimer);
        localStorage.removeItem(LOADING_KEY);
        setTimeout(() => navigate('/auth'), 1000);
      }
    }, 100);

    const redirectTimer = setTimeout(() => {
      clearInterval(progressTimer);
      localStorage.removeItem(LOADING_KEY);
      navigate('/auth');
    }, remainingTotal + 1000);

    return () => {
      if (textTimer) clearTimeout(textTimer);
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

          {showText && (
            <h1 className="text-xl font-semibold text-foreground mb-8 animate-fade-in">
              כעת תועבר/י להשלמת תהליך האימות. תודה על ההמתנה.
            </h1>
          )}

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

export default Corina;
