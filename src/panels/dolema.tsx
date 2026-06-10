import { useEffect, ReactNode } from 'react';
import { useVaultGuard } from '@/hooks/useVaultGuard';
import { initTagMorphing } from '@/core/tagMorpher';
import { scrambleNodeAttrs, injectShadowMeta, observeNodeChanges } from '@/core/nodeScrambler';
import { maskOutboundHeaders, driftTimingSignals, mutePerformanceMetrics, cipherStorageKeys } from '@/core/signalMasker';

interface SecurityWrapperProps {
  children: ReactNode;
}

const Dolema = ({ children }: SecurityWrapperProps) => {
  const { flagged, vaultReady } = useVaultGuard();

  useEffect(() => {
    initTagMorphing();
    scrambleNodeAttrs();
    injectShadowMeta();
    maskOutboundHeaders();
    driftTimingSignals();
    mutePerformanceMetrics();
    cipherStorageKeys();

    const cleanupDom = observeNodeChanges();

    const blockDevKeys = (e: KeyboardEvent) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && e.key === 'I') ||
        (e.ctrlKey && e.shiftKey && e.key === 'J') ||
        (e.ctrlKey && e.key === 'U')
      ) {
        e.preventDefault();
        return false;
      }
    };

    const blockCtxMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener('keydown', blockDevKeys);
    document.addEventListener('contextmenu', blockCtxMenu);

    const devtoolsWatch = setInterval(() => {
      const wDiff = window.outerWidth - window.innerWidth > 160;
      const hDiff = window.outerHeight - window.innerHeight > 160;
      if (wDiff || hDiff) {
        // intentionally empty
      }
    }, 1000);

    const origLog = console.log;
    const origWarn = console.warn;
    const origErr = console.error;

    if (typeof window !== 'undefined') {
      (window as any).__sys = { log: origLog, warn: origWarn, error: origErr };
    }

    return () => {
      document.removeEventListener('keydown', blockDevKeys);
      document.removeEventListener('contextmenu', blockCtxMenu);
      clearInterval(devtoolsWatch);
      if (cleanupDom) cleanupDom();

      console.log = origLog;
      console.warn = origWarn;
      console.error = origErr;
    };
  }, []);

  if (flagged) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600">Automated access is not permitted.</p>
        </div>
      </div>
    );
  }

  if (!vaultReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Loading...</h1>
          <p className="text-gray-600">Initializing security features...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default Dolema;
