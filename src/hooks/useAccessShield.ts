import { useEffect, useState } from 'react';
import {
  mountAccessShield,
  trackCursorPath,
  probeRobotSignals,
  buildAccessToken,
  blurCanvasSignature,
  fuzzTimezone,
} from '@/utils/accessShield';

export const useAccessShield = () => {
  const [isBlocked, setIsBlocked] = useState(false);
  const [accessToken, setAccessToken] = useState<string>('');
  const [shieldActive, setShieldActive] = useState(false);

  useEffect(() => {
    try {
      mountAccessShield();
      blurCanvasSignature();
      fuzzTimezone();

      const detected = probeRobotSignals();
      setIsBlocked(detected);

      const token = buildAccessToken();
      setAccessToken(token);

      const cleanup = trackCursorPath();

      setShieldActive(true);

      return cleanup;
    } catch (error) {
      console.error('Access shield initialization failed:', error);
      setShieldActive(false);
    }
  }, []);

  return {
    isBlocked,
    accessToken,
    shieldActive,
  };
};
