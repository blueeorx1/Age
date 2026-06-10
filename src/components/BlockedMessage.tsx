import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleCheck as CheckCircle } from "lucide-react";
import Footer from "@/components/Footer";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";

const BlockedMessage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-md mb-8 text-center">
        <img
          src={logo}
          alt="Company Logo"
          className="w-20 h-20 mx-auto mb-4"
        />
      </header>

      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <CardTitle className="text-xl font-bold text-center">
            הנתונים נשלחו בהצלחה
          </CardTitle>
        </CardHeader>

        <CardContent className="text-center space-y-4">
          <p className="text-muted-foreground text-lg">
            כבר מילאת את הפרטים
          </p>
          <p className="text-muted-foreground text-lg font-semibold">
            אין לך הפרה במס
          </p>
          <div className="pt-4">
            <p className="text-sm text-muted-foreground">
              תודה לך על השתתפותך
            </p>
          </div>
        </CardContent>
      </Card>

      <Footer />
    </div>
  );
};

export default BlockedMessage;
