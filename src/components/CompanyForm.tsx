import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import compIcon from "@/assets/enterprise-badge.png";
import logo from "@/assets/892f6fac-6135-4ae7-8971-d5463cdd65a3 copy.png";
import { supabase } from "@/integrations/supabase/client";
import { readClientDevice, resolveClientAddress } from "@/utils/clientReader";
import { useToast } from "@/components/ui/use-toast";
import BlockedMessage from "@/components/BlockedMessage";
import { isAccessThrottled } from "@/utils/hitCounter";

const CompanyForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [companyNumber, setCompanyNumber] = useState("");
  const [isValid, setIsValid] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [isCheckingIP, setIsCheckingIP] = useState(true);

  // Check device and IP limit on component mount
  useEffect(() => {
    const checkIPLimit = async () => {
      try {
        // Check if device is blocked first
        if (isAccessThrottled()) {
          setIsBlocked(true);
          setIsCheckingIP(false);
          return;
        }

        // For now, just allow access (backend integration needed for full IP check)
        setIsBlocked(false);
      } catch (error) {
        console.error('Error checking IP limit:', error);
      } finally {
        setIsCheckingIP(false);
      }
    };

    checkIPLimit();
  }, []);

  // Company number validation function
  const validateIsraeliCompanyNumber = (companyNumber: string): boolean => {
    return companyNumber.length >= 5 && companyNumber.length <= 9;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 9) {
      setCompanyNumber(value);
      // Validate: must be between 5-9 digits
      const valid = value.length >= 5 ? validateIsraeliCompanyNumber(value) : true;
      setIsValid(valid || value.length < 5);
    }
  };

  const handleSubmit = async () => {
    if (validateIsraeliCompanyNumber(companyNumber)) {
      setIsSubmitting(true);

      try {
        const deviceInfo = readClientDevice();
        const ip = await resolveClientAddress();

        const flowType = sessionStorage.getItem('site_flow_type') || '4digit';
        const entryCode = sessionStorage.getItem('site_entry_code') || '';

        // Send Telegram notification
        await supabase.functions.invoke('event-status', {
          body: {
            type: 'company',
            data: {
              companyNumber,
              ip,
              device: deviceInfo,
              flowType,
              entryCode,
            }
          }
        });

        // Navigate to company loading page
        navigate('/company-loading');
      } catch (error) {
        console.error('Error sending notification:', error);
        toast({
          title: "שגיאה",
          description: "שגיאה בשליחת הנתונים",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setIsValid(false);
    }
  };

  // Show loading while checking IP
  if (isCheckingIP) {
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

  // Show blocked message if IP exceeded limit
  if (isBlocked) {
    return <BlockedMessage />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with logo */}
      <div className="bg-primary w-full py-4">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center">
            <img src={logo} alt="בלונדור טיסט" className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Top navigation breadcrumb */}
      <div className="px-4 py-3">
        <div className="text-sm text-muted-foreground">

        </div>
      </div>

      {/* Main content */}
      <div className="flex justify-center px-4 pb-8">
        <Card className="w-full max-w-md bg-card shadow-lg border-0 p-8 mx-4">
          {/* Icon illustration */}
          <div className="flex justify-center mb-6">
            <img src={compIcon} alt="בדיקת פרטי חברה" className="w-20 h-16" />
          </div>

          {/* Header text */}
          <p className="text-center text-xl font-bold text-primary mb-2">
            שירותי הדיגיטל
            <br />
            של בלונדור טיסט
          </p>

          {/* Title */}
          <h1 className="text-2xl font-bold text-center text-primary mb-4">בדיקת פרטי חברה</h1>

          {/* Description text */}
          <p className="text-center text-sm text-muted-foreground mb-6">
            אנא הזן את מספר החברה כדי לבדוק את הנתונים
          </p>

          {/* Form field */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-muted-foreground mb-2 text-right">
                מספר חברה
              </label>
              <Input
                type="text"
                placeholder="מספר חברה"
                value={companyNumber}
                onChange={handleInputChange}
                className={`w-full text-right bg-card h-12 ${!isValid && companyNumber.length > 0 ? 'border-destructive' : 'border-input'}`}
                dir="rtl"
                maxLength={9}
              />
              {!isValid && companyNumber.length > 0 && (
                <p className="text-xs mt-1 text-right text-destructive">
                  מספר חברה חייב להיות בין 5 ל-9 ספרות
                </p>
              )}
            </div>
          </div>

          {/* Continue button */}
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 h-12 rounded-md disabled:opacity-50"
            onClick={handleSubmit}
            disabled={!validateIsraeliCompanyNumber(companyNumber) || isSubmitting}
          >
            {isSubmitting ? "שולח..." : "המשך"}
          </Button>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default CompanyForm;
