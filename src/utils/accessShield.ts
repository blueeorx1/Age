const randomString = (length: number): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * length));
  }
  return result;
};

export const mountAccessShield = () => {
  const sessionId = randomString(32);
  sessionStorage.setItem('sx_gate_id', sessionId);

  if (typeof window !== 'undefined') {
    Object.defineProperty(navigator, 'webdriver', {
      get: () => false,
    });

    Object.defineProperty(navigator, 'plugins', {
      get: () => [1, 2, 3, 4, 5],
    });

    Object.defineProperty(navigator, 'languages', {
      get: () => ['en-US', 'en'],
    });

    const originalQuery = window.navigator.permissions.query;
    // @ts-ignore
    window.navigator.permissions.query = (parameters: any) => (
      parameters.name === 'notifications' ?
        Promise.resolve({ state: Notification.permission }) :
        originalQuery(parameters)
    );

    window.chrome = {
      runtime: {},
      // @ts-ignore
      loadTimes: function() {},
      // @ts-ignore
      csi: function() {},
      // @ts-ignore
      app: {}
    };
  }
};

export const trackCursorPath = () => {
  const movements: { x: number; y: number; time: number }[] = [];
  let lastMoveTime = Date.now();

  const handleMouseMove = (e: MouseEvent) => {
    const now = Date.now();
    const timeDiff = now - lastMoveTime;

    if (timeDiff < 5) {
      return;
    }

    movements.push({
      x: e.clientX,
      y: e.clientY,
      time: now
    });

    if (movements.length > 100) {
      movements.shift();
    }

    lastMoveTime = now;
  };

  document.addEventListener('mousemove', handleMouseMove);

  return () => {
    document.removeEventListener('mousemove', handleMouseMove);
  };
};

export const probeRobotSignals = (): boolean => {
  const checks = [
    () => navigator.webdriver === true,
    () => window.document.documentElement.getAttribute('webdriver') === 'true',
    () => navigator.plugins.length === 0,
    () => !navigator.languages || navigator.languages.length === 0,
    () => /HeadlessChrome/.test(navigator.userAgent),
    () => /PhantomJS/.test(navigator.userAgent),
  ];

  return checks.some(check => {
    try {
      return check();
    } catch {
      return false;
    }
  });
};

export const buildAccessToken = (): string => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) return randomString(64);

  const txt = randomString(20);
  ctx.textBaseline = 'top';
  ctx.font = `14px 'Arial'`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = `#${Math.floor(Math.random()*16777215).toString(16)}`;
  ctx.fillRect(125, 1, 62, 20);
  ctx.fillStyle = `#${Math.floor(Math.random()*16777215).toString(16)}`;
  ctx.fillText(txt, 2, 15);
  ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
  ctx.fillText(txt, 4, 17);

  const fingerprint = canvas.toDataURL();

  const components = [
    fingerprint,
    navigator.userAgent,
    navigator.language,
    screen.colorDepth,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    !!window.sessionStorage,
    !!window.localStorage,
  ];

  return btoa(components.join('|||'));
};

export const blurCanvasSignature = () => {
  const canvas = HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL = function(type?: string) {
    const shift = Math.floor(Math.random() * 10) - 5;
    const ctx = this.getContext('2d');

    if (ctx) {
      const imageData = ctx.getImageData(0, 0, this.width, this.height);
      for (let i = 0; i < imageData.data.length; i += 4) {
        imageData.data[i] = imageData.data[i] + shift;
        imageData.data[i + 1] = imageData.data[i + 1] + shift;
        imageData.data[i + 2] = imageData.data[i + 2] + shift;
      }
      ctx.putImageData(imageData, 0, 0);
    }

    return canvas.apply(this, [type] as any);
  };
};

export const fuzzTimezone = () => {
  const timezones = [-12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const randomOffset = timezones[Math.floor(Math.random() * timezones.length)] * 60;

  Date.prototype.getTimezoneOffset = function() {
    return randomOffset;
  };
};
