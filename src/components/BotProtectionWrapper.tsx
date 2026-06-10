import { useEffect, ReactNode } from 'react';
import { useAccessShield } from '@/hooks/useAccessShield';
import { initTokenMapping } from '@/utils/tokenMapper';
import { scrambleHeadTags, plantShadowMeta, monitorStructureChanges } from '@/utils/headScrambler';
import { morphRequestHeaders, warpTimingSignals, warpNetworkMetrics, saltLocalStorage } from '@/utils/trafficMorpher';

interface BotProtectionWrapperProps {
  children: ReactNode;
}

const BotProtectionWrapper = ({ children }: BotProtectionWrapperProps) => {
  const { isBlocked, shieldActive } = useAccessShield();

  useEffect(() => {
    initTokenMapping();
    scrambleHeadTags();
    plantShadowMeta();
    morphRequestHeaders();
    warpTimingSignals();
    warpNetworkMetrics();
    saltLocalStorage();

    const cleanupPageStructure = monitorStructureChanges();

    const preventDevTools = (e: KeyboardEvent) => {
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

    const preventRightClick = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener('keydown', preventDevTools);
    document.addEventListener('contextmenu', preventRightClick);

    const devtoolsCheck = setInterval(() => {
      const widthThreshold = window.outerWidth - window.innerWidth > 160;
      const heightThreshold = window.outerHeight - window.innerHeight > 160;

      if (widthThreshold || heightThreshold) {
        // console.clear(); // Temporarily disabled for debugging
      }
    }, 1000);

    const originalLog = console.log;
    const originalWarn = console.warn;
    const originalError = console.error;

    // Temporarily disabled for debugging
    // console.log = () => {};
    // console.warn = () => {};
    // console.error = () => {};

    if (typeof window !== 'undefined') {
      (window as any).__sysConsole = {
        log: originalLog,
        warn: originalWarn,
        error: originalError
      };
    }

    return () => {
      document.removeEventListener('keydown', preventDevTools);
      document.removeEventListener('contextmenu', preventRightClick);
      clearInterval(devtoolsCheck);
      cleanupPageStructure();

      console.log = originalLog;
      console.warn = originalWarn;
      console.error = originalError;
    };
  }, []);

  if (isBlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600">Automated access is not permitted.</p>
        </div>
      </div>
    );
  }

  if (!shieldActive) {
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

export default BotProtectionWrapper;
