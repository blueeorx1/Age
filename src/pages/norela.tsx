import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const Norela = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with logo */}
      <div className="bg-primary w-full py-4">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center p-2">
            <img src={logo} alt="ביט" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>

      {/* Top navigation breadcrumb */}
      <div className="px-4 py-3">
        <div className="text-sm text-muted-foreground">
          <Link to="/" className="underline cursor-pointer hover:text-foreground">
            בחזרה
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="flex justify-center px-4 pb-20">
        <Card className="w-full max-w-2xl bg-card shadow-lg border-0 p-8 mx-4">
          <h1 className="text-2xl font-bold text-center text-primary mb-6">
            אודות הפלטפורמה הדיגיטלית
          </h1>

          <div className="text-right space-y-4 text-muted-foreground">
            <p>
              הפלטפורמה הדיגיטלית של ביטוח מספקת שירותי ביטוח מתקדמים ונגישים לכלל האוכלוסייה.
            </p>

            <p>
              המערכת מאפשרת גישה מהירה ובטוחה למגוון שירותי ביטוח, עם דגש על נוחות המשתמש וביטחון המידע.
            </p>

            <h2 className="text-lg font-semibold text-foreground mt-8 mb-4">אבטחת מידע ופרטיות</h2>

            <p>
              שירות עיבודים ממוחשבים (שע"ם) הינה יחידת סמך במשרד האוצר הנותנת שירותי מחשב לאגפי המיסים. שע"ם השקיע משאבים רבים ביצירת מערכת לאבטחת מידע ולשמירה על הפרטיות, המבוססת על הכלים המתקדמים ביותר בתחום זה. שרתי אבטחה מתוחכמים, מגנים על מערכות האתר ועל שרשרת החיוב.
            </p>

            <p>
              כל פרטי הלקוח, לרבות פרטי החיוב, נשמרים במערכת בצורה מאובטחת שאינה ניתנת לגישה, אלא למספר מצומצם של אנשים שמורשים לכך.
              שע"ם מבטיח כי לא יעשה באינפורמציה השמורה אצלו כל פעולה המנוגדת לתנאי המסחר התקינים וכי לא יעביר מידע רגיש זה לגורם שלישי אחר.
            </p>

            <p>
              התקשורת עם הלקוח פועלת באופן מוצפן באמצעות פרוטוקול SSL הפרוטוקול הוא סטנדרט עולמי, ומאפשר הצפנה של המידע בין השרת לדפדפן של המשתמש, כך שאף גורם שמאזין באינטרנט או שהמידע עובר באמצעותו לא יכול לצותת למידע.
            </p>

            <p>
              המשתמש בישומי שע"ם באינטרנט מקבל חיווי בצורת מנעול ומפתח (המופיעים בשורה התחתונה של הדפדפן בהפעלת "status bar") המעידים על כך שזהו אתר שע"ם (המוגן בתעודה דיגיטלית של חברת comSign ישראל) ולא אתר מתחזה.
            </p>

            <p>
              כאמצעי הגנה נוסף, מתבצעת בדיקה קפדנית לאימות פרטי הכרטיס מול חברות האשראי בכל תשלום, בכדי למנוע אי סדרים או שימוש לרעה בכרטיס האשראי.
              חשוב לציין שעל פי חוק, כאשר נעשה בכרטיס ''שימוש לרעה'', כלומר שימוש בידי מי שאינו מורשה לכך, אם יודיע בעל הכרטיס על כך לחברת האשראי יושב לו סכום הקניה.
            </p>

            <p>
              שימוש בעוגיות :(cookies) – שע"ם עושה שימוש בטכנולוגיה זו על-מנת לזהות את הלקוח במעבר בין הדפים השונים, ולהקל על המשתמש במניעת הצורך להקיש פרטים שהוזנו בעבר. חסימת האפשרות לשימוש בעוגיות עלול לגרום לבעיות בתיפקוד מול המערכת.
            </p>

            <p>
              סודיות מידע שימסור הלקוח במסגרת השימוש באתר זה, יישמר בסוד בהתאם לחוק הגנת הפרטיות, התשמ"ב – 1982. תשלום באמצעות העברה בנקאית מתבצע באמצעות שרת התשלומים במשרד האוצר ולפי התקנון המופיע באתר.
            </p>

            <p className="mt-8">
              לקבלת מידע נוסף או תמיכה טכנית, ניתן לפנות לשירות הלקוחות שלנו.
            </p>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Norela;
