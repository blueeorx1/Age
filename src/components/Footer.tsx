import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="hidden md:block fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground py-3 px-6">
      <div className="flex justify-center items-center gap-6 text-sm">
        <Link
          to="/terms"
          className="flex items-center gap-2 hover:text-primary-foreground/80 underline transition-colors"
        >
          <span>©</span>
          <span>כל הזכויות שמורות</span>
        </Link>
        <Link
          to="/about"
          className="hover:text-primary-foreground/80 underline transition-colors"
        >
          אודות
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
