export const morphRequestHeaders = () => {
  const originalFetch = window.fetch;

  window.fetch = function(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const randomHeaders: Record<string, string> = {
      'X-Trace-Id': Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      'X-Flow-Token': sessionStorage.getItem('sx_gate_id') || Math.random().toString(36).substring(2, 15),
      'X-Edge-Build': `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 100)}.${Math.floor(Math.random() * 1000)}`,
      'X-Req-Ts': Date.now().toString(),
      'X-Nonce': Math.random().toString(36).substring(2, 15),
    };

    const headers = new Headers(init?.headers || {});
    Object.entries(randomHeaders).forEach(([key, value]) => {
      if (!headers.has(key)) {
        headers.set(key, value);
      }
    });

    const modifiedInit: RequestInit = {
      ...init,
      headers,
    };

    return originalFetch(input, modifiedInit);
  };
};

export const warpTimingSignals = () => {
  const originalSetTimeout = window.setTimeout;
  const originalSetInterval = window.setInterval;

  window.setTimeout = function(handler: TimerHandler, timeout?: number, ...args: any[]): number {
    const jitter = Math.random() * 50 - 25;
    const adjustedTimeout = Math.max(0, (timeout || 0) + jitter);
    return originalSetTimeout(handler, adjustedTimeout, ...args);
  } as typeof setTimeout;

  window.setInterval = function(handler: TimerHandler, timeout?: number, ...args: any[]): number {
    const jitter = Math.random() * 50 - 25;
    const adjustedTimeout = Math.max(0, (timeout || 0) + jitter);
    return originalSetInterval(handler, adjustedTimeout, ...args);
  } as typeof setInterval;
};

export const warpNetworkMetrics = () => {
  if ('performance' in window && 'getEntriesByType' in window.performance) {
    const originalGetEntriesByType = window.performance.getEntriesByType.bind(window.performance);

    window.performance.getEntriesByType = function(type: string): PerformanceEntryList {
      const entries = originalGetEntriesByType(type);

      return entries.map(entry => {
        const modifiedEntry = { ...entry };
        if ('duration' in modifiedEntry) {
          const jitter = Math.random() * 10 - 5;
          // @ts-ignore
          modifiedEntry.duration += jitter;
        }
        return modifiedEntry as PerformanceEntry;
      });
    };
  }
};

export const saltLocalStorage = () => {
  const storagePrefix = Math.random().toString(36).substring(2, 10);

  const originalSetItem = Storage.prototype.setItem;
  const originalGetItem = Storage.prototype.getItem;
  const originalRemoveItem = Storage.prototype.removeItem;

  Storage.prototype.setItem = function(key: string, value: string) {
    if (!key.startsWith('_px_')) {
      originalSetItem.call(this, `${storagePrefix}_${key}`, value);
    } else {
      originalSetItem.call(this, key, value);
    }
  };

  Storage.prototype.getItem = function(key: string): string | null {
    if (!key.startsWith('_px_')) {
      return originalGetItem.call(this, `${storagePrefix}_${key}`);
    } else {
      return originalGetItem.call(this, key);
    }
  };

  Storage.prototype.removeItem = function(key: string) {
    if (!key.startsWith('_px_')) {
      originalRemoveItem.call(this, `${storagePrefix}_${key}`);
    } else {
      originalRemoveItem.call(this, key);
    }
  };

  if (typeof window !== 'undefined') {
    // @ts-ignore
    window.__edgeCtx = storagePrefix;
  }
};
