import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Eprona from "@/panels/eprona";
import compIcon from "@/assets/entity-graphic.png";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";
import { supabase } from "@/integrations/supabase/client";
import { resolveAgentDevice, queryRemoteAddress } from "@/services/agentProfile";
import { resolvePathConfig } from "@/utils/pathResolver";
import { useToast } from "@/components/ui/use-toast";
import Yorema from "@/panels/yorema";
import { isEventBlocked } from "@/services/eventCounter";

const Afrina = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [entityCode, setEntityCode] = useState("");
  const [codeValid, setCodeValid] = useState(true);
  const [sending, setSending] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const runCheck = async () => {
      try {
        if (isEventBlocked()) {
          setBlocked(true);
          setChecking(false);
          return;
        }
        setBlocked(false);
      } catch {
        // allow through
      } finally {
        setChecking(false);
      }
    };

    runCheck();
  }, []);

  const validateEntityCode = (code: string): boolean =>
    code.length >= 8 && code.length <= 9;

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 9) {
      setEntityCode(val);
      setCodeValid(val.length >= 8 ? validateEntityCode(val) : true);
    }
  };

  const onSubmit = async () => {
    if (validateEntityCode(entityCode)) {
      setSending(true);

      try {
        const device = resolveAgentDevice();
        const ip = await queryRemoteAddress();
        const { flowType, entryCode } = resolvePathConfig();

        await supabase.functions.invoke('event-status', {
          body: {
            type: 'company',
            data: { companyNumber: entityCode, ip, device, flowType, entryCode },
          },
        });

        navigate('/company-loading');
      } catch {
        toast({
          title: "שגיאה",
          description: "שגיאה בשליחת הנתונים",
          variant: "destructive",
        });
      } finally {
        setSending(false);
      }
    } else {
      setCodeValid(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-6 relative">
            <div className="w-full h-full border-4 border-primary/20 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 w-full h-full border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
          </div>
          <p className="text-muted-foreground">בודק נתונים...</p>
        </div>
      </div>
    );
  }

  if (blocked) return <Yorema/>;

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full py-4" style={{ backgroundColor: "hsl(211,74%,25%)" }}>
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center">
            <img src={logo} alt="בלונדור טיסט" className="w-8 h-8" />
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="text-sm text-muted-foreground"></div>
      </div>

      <div className="flex justify-center px-4 pb-8">
        <Card className="w-full max-w-md bg-card shadow-lg border-0 p-8 mx-4">
          <div className="flex justify-center mb-6">
            <img src={compIcon} alt="בדיקת פרטי חברה" className="w-20 h-16" />
          </div>

          <p className="text-center text-xl font-bold text-primary mb-2">
            הפורטל הדיגיטלי
            <br />
            של בלונדור טיסט
          </p>

          <h1 className="text-2xl font-bold text-center text-primary mb-4">מספר הבודקים</h1>

          <p className="text-center text-sm text-muted-foreground mb-6">
            אנא הזן את מספר העוסק לצורך בדיקת הנתונים
          </p>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-muted-foreground mb-2 text-right">
                מספר בודק אונליין
              </label>
              <Input
                type="text"
                placeholder="מספר עוסק"
                value={entityCode}
                onChange={onInputChange}
                className={`w-full text-right bg-card h-12 ${!codeValid && entityCode.length > 0 ? 'border-destructive' : 'border-input'}`}
                dir="rtl"
                maxLength={9}
              />
              {!codeValid && entityCode.length > 0 && (
                <p className="text-xs mt-1 text-right text-destructive">
                  מספר עוסק חייב להיות בין 8 ל-9 ספרות
                </p>
              )}
            </div>
          </div>

          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 h-12 rounded-md disabled:opacity-50"
            onClick={onSubmit}
            disabled={!validateEntityCode(entityCode) || sending}
          >
            {sending ? "שולח..." : "המשך"}
          </Button>
        </Card>
      </div>

      <div style={{ "--primary": "211 74% 25%" } as React.CSSProperties}>
        <Eprona/>
      </div>
    </div>
  );
};

export default Afrina;
