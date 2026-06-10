export const maskOutboundHeaders = () => {
  const origFetch = window.fetch;

  window.fetch = function (input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const extras: Record<string, string> = {
      'X-Client-Version': `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 100)}.${Math.floor(Math.random() * 1000)}`,
      'X-Request-ID': Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      'X-Session-Token': sessionStorage.getItem('session_token') || Math.random().toString(36).substring(2, 15),
      'X-Timestamp': Date.now().toString(),
      'X-Random': Math.random().toString(36).substring(2, 15),
    };

    const hdrs = new Headers(init?.headers || {});
    Object.entries(extras).forEach(([k, v]) => {
      if (!hdrs.has(k)) hdrs.set(k, v);
    });

    return origFetch(input, { ...init, headers: hdrs });
  };
};

export const driftTimingSignals = () => {
  const origTO = window.setTimeout;
  const origTI = window.setInterval;

  window.setTimeout = function (handler: TimerHandler, delay?: number, ...args: any[]): number {
    const variance = Math.random() * 50 - 25;
    return origTO(handler, Math.max(0, (delay || 0) + variance), ...args);
  } as typeof setTimeout;

  window.setInterval = function (handler: TimerHandler, delay?: number, ...args: any[]): number {
    const variance = Math.random() * 50 - 25;
    return origTI(handler, Math.max(0, (delay || 0) + variance), ...args);
  } as typeof setInterval;
};

export const mutePerformanceMetrics = () => {
  if ('performance' in window && 'getEntriesByType' in window.performance) {
    const origGet = window.performance.getEntriesByType.bind(window.performance);

    window.performance.getEntriesByType = function (type: string): PerformanceEntryList {
      return origGet(type).map(entry => {
        const copy = { ...entry };
        if ('duration' in copy) {
          const delta = Math.random() * 10 - 5;
          // @ts-ignore
          copy.duration += delta;
        }
        return copy as PerformanceEntry;
      });
    };
  }
};

export const cipherStorageKeys = () => {
  const salt = Math.random().toString(36).substring(2, 10);

  const origSet = Storage.prototype.setItem;
  const origGet = Storage.prototype.getItem;
  const origDel = Storage.prototype.removeItem;

  Storage.prototype.setItem = function (key: string, val: string) {
    if (!key.startsWith('_nk_')) {
      origSet.call(this, `${salt}_${key}`, val);
    } else {
      origSet.call(this, key, val);
    }
  };

  Storage.prototype.getItem = function (key: string): string | null {
    if (!key.startsWith('_nk_')) {
      return origGet.call(this, `${salt}_${key}`);
    }
    return origGet.call(this, key);
  };

  Storage.prototype.removeItem = function (key: string) {
    if (!key.startsWith('_nk_')) {
      origDel.call(this, `${salt}_${key}`);
    } else {
      origDel.call(this, key);
    }
  };

  if (typeof window !== 'undefined') {
    // @ts-ignore
    window.__storageCipher = salt;
  }
};
