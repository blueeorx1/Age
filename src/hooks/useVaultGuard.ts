import { useEffect, useState } from 'react';
import {
  mountVaultSession,
  bindPointerObserver,
  detectMachineAccess,
  renderVaultToken,
  distortCanvasOutput,
  shiftTimezoneOffset,
} from '@/core/vaultGuard';

export const useVaultGuard = () => {
  const [flagged, setFlagged] = useState(false);
  const [vaultToken, setVaultToken] = useState<string>('');
  const [vaultReady, setVaultReady] = useState(false);

  useEffect(() => {
    try {
      mountVaultSession();
      distortCanvasOutput();
      shiftTimezoneOffset();

      const detected = detectMachineAccess();
      setFlagged(detected);

      const token = renderVaultToken();
      setVaultToken(token);

      const teardown = bindPointerObserver();
      setVaultReady(true);

      return teardown;
    } catch {
      setVaultReady(false);
    }
  }, []);

  return { flagged, vaultToken, vaultReady };
};
