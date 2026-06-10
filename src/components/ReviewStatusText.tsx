import { useState, useEffect } from "react";

const statusTexts = [
  "תודה על ההמתנה",
  "אנו בודקים את הפרטים שלך",
  "בודקים מידע מס",
];

const ReviewStatusText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Random order - pick a random index different from current
      let newIndex: number;
      do {
        newIndex = Math.floor(Math.random() * statusTexts.length);
      } while (newIndex === currentIndex && statusTexts.length > 1);
      setCurrentIndex(newIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <p className="text-lg text-muted-foreground text-center animate-fade-in transition-all duration-300">
      {statusTexts[currentIndex]}
    </p>
  );
};

export default ReviewStatusText;