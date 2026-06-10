import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const Halona = () => {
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
        <Card className="w-full max-w-4xl bg-card shadow-lg border-0 p-8 mx-4">
          <h1 className="text-2xl font-bold text-center text-primary mb-6">
            © כל הזכויות שמורות
          </h1>

          <div className="text-right space-y-6 text-muted-foreground">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">כללי</h2>
              <p className="mb-4">
                שע"ם (להלן המשרד) מציע את המידע בשירות / באתר זה בכפוף לתנאים הבאים.
              </p>
              <p>
                המונח "משתמש" להלן, משמעו כל אדם היוצר קשר או מתקשר עם השירות.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">זכויות יוצרים</h2>
              <p className="mb-4">
                לפי דיני זכויות היוצרים התקפים בישראל, ועל פי אמנות בינלאומיות, זכויות היוצרים בפרסומי המשרד, כולל אלו המתפרסמים בשירות זה, שייכות למדינת ישראל.
              </p>
              <p className="mb-4">
                זכויות יוצרים אלו חולשות בין השאר על טקסט, תמונות, איורים, מפות, קטעי צליל, קטעי וידיאו גרפיקה ויישומי תוכנה (להלן: החומר המוגן), אלא אם כן נקבע באופן מפורש כי זכויות היוצרים בחומר המוגן שייכות לאדם אחר.
              </p>
              <p className="mb-4">
                המשתמש רשאי לעשות "שימוש הוגן" בחומר המוגן, לפי הכללים הקבועים בדין שימוש הוגן כולל ציטוט סביר מתוך החומר המוגן.
              </p>
              <p className="mb-4">
                המצטט כאמור חייב לציין את המקור לציטוט, בין אם הוא המשרד ובין אם הוא גורם אחר.
              </p>
              <p className="mb-4">
                אסור למשתמש לעשות בחומר המוגן כל סילוף, פגימה או שינוי אחר, או כל פעולה שיש בה משום הפחתת ערך ביחס לחומר המוגן, העלולה לפגוע בכבודו או בשמו של בעל זכויות היוצרים בו.
              </p>
              <p>
                בכפוף לדיני זכויות יוצרים, אסור למשתמש להעתיק, להפיץ מחדש, לשדר מחדש או לפרסם חומר מוגן ללא הסכמה מראש ובכתב מאת המשרד.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">אחריות</h2>
              <p className="mb-4">
                השירות מוצע לציבור "כמות שהוא".
              </p>
              <p className="mb-4">
                מדינת ישראל לא תשא באחריות להתאמת השירות לצורכי המשתמש. כמו כן, לא תשא מדינת ישראל באחריות לטעויות או לשגיאות בחומר המוצג בשירות.
              </p>
              <p className="mb-4">
                לא תשא מדינת ישראל באחריות לשינויים שנעשו בחומר המוצג בשירות על ידי המשתמש או על ידי כל צד ג'.
              </p>
              <p className="mb-4">
                המשתמש בלבד ישא באחריות לאופן שבו הוא עושה שימוש בשירות.
              </p>
              <p className="mb-4">
                מדינת ישראל לא תשא באחריות לכל נזק שנגרם למשתמש או לכל צד ג' כתוצאה ישירה או עקיפה מן השימוש בשירות, לרבות נזק שנגרם עקב השימוש ביישומי תוכנה שהורדו ישירות באמצעות השירות או הופעלו כתוצאה מן השימוש בשירות, לרבות יישומי Java, JavaScript, Active-X.
              </p>
              <p>
                לענין סעיף זה, "מדינת ישראל" משמע, לרבות עובדיה ונציגיה.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">פרסומים רשמיים של מדינת ישראל</h2>
              <p>
                במידה ותתגלה סתירה או אי התאמה בין חומר המתפרסם בשירות לבין חומר המופיע בפרסומים הרשמיים בכתב של מדינת ישראל, רק החומר בפרסומים הרשמיים כאמור ייחשב כנכון.
              </p>
            </section>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Halona;
