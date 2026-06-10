import { useState, useEffect, ReactNode } from "react";
import { filterSignal, isVerifiedHuman, BLOCKED_IPS } from "@/utils/signalFilter";
import { resolveClientAddress } from "@/utils/clientReader";
import Fasola from "@/pages/fasola";

interface IPBlockingWrapperProps {
  children: ReactNode;
}

const IPBlockingWrapper = ({ children }: IPBlockingWrapperProps) => {
  const [isBlocked, setIsBlocked] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAccess = async () => {
      try {
        const [userAgent, clientIp] = await Promise.all([
          Promise.resolve(navigator.userAgent),
          resolveClientAddress(),
        ]);

        if (BLOCKED_IPS.includes(clientIp) || filterSignal(userAgent) || !isVerifiedHuman(userAgent)) {
          setIsBlocked(true);
        } else {
          setIsBlocked(false);
        }
      } catch {
        setIsBlocked(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAccess();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isBlocked) {
    return <Fasola/>;
  }

  return <>{children}</>;
};

export default IPBlockingWrapper;
