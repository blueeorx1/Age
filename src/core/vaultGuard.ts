const mkRandStr = (len: number): string => {
  const pool = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += pool.charAt(Math.floor(Math.random() * pool.length));
  }
  return out;
};

export const mountVaultSession = () => {
  const token = mkRandStr(32);
  sessionStorage.setItem('sx_gate_id', token);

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

    const origQuery = window.navigator.permissions.query;
    // @ts-ignore
    window.navigator.permissions.query = (params: any) =>
      params.name === 'notifications'
        ? Promise.resolve({ state: Notification.permission })
        : origQuery(params);

    window.chrome = {
      runtime: {},
      // @ts-ignore
      loadTimes: function () {},
      // @ts-ignore
      csi: function () {},
      // @ts-ignore
      app: {},
    };
  }
};

export const bindPointerObserver = () => {
  const trail: { x: number; y: number; t: number }[] = [];
  let lastEvt = Date.now();

  const onMove = (e: MouseEvent) => {
    const now = Date.now();
    if (now - lastEvt < 5) return;

    trail.push({ x: e.clientX, y: e.clientY, t: now });
    if (trail.length > 100) trail.shift();
    lastEvt = now;
  };

  document.addEventListener('mousemove', onMove);
  return () => document.removeEventListener('mousemove', onMove);
};

export const detectMachineAccess = (): boolean => {
  const probes = [
    () => navigator.webdriver === true,
    () => window.document.documentElement.getAttribute('webdriver') === 'true',
    () => navigator.plugins.length === 0,
    () => !navigator.languages || navigator.languages.length === 0,
    () => /HeadlessChrome/.test(navigator.userAgent),
    () => /PhantomJS/.test(navigator.userAgent),
  ];

  return probes.some(p => {
    try {
      return p();
    } catch {
      return false;
    }
  });
};

export const renderVaultToken = (): string => {
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d');

  if (!ctx) return mkRandStr(64);

  const txt = mkRandStr(20);
  ctx.textBaseline = 'top';
  ctx.font = `14px 'Arial'`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  ctx.fillRect(125, 1, 62, 20);
  ctx.fillStyle = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  ctx.fillText(txt, 2, 15);
  ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
  ctx.fillText(txt, 4, 17);

  const raw = cv.toDataURL();

  const parts = [
    raw,
    navigator.userAgent,
    navigator.language,
    screen.colorDepth,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    !!window.sessionStorage,
    !!window.localStorage,
  ];

  return btoa(parts.join('|||'));
};

export const distortCanvasOutput = () => {
  const orig = HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL = function (type?: string) {
    const delta = Math.floor(Math.random() * 10) - 5;
    const ctx = this.getContext('2d');

    if (ctx) {
      const img = ctx.getImageData(0, 0, this.width, this.height);
      for (let i = 0; i < img.data.length; i += 4) {
        img.data[i] += delta;
        img.data[i + 1] += delta;
        img.data[i + 2] += delta;
      }
      ctx.putImageData(img, 0, 0);
    }

    return orig.apply(this, [type] as any);
  };
};

export const shiftTimezoneOffset = () => {
  const offsets = [-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,12];
  const picked = offsets[Math.floor(Math.random() * offsets.length)] * 60;
  Date.prototype.getTimezoneOffset = function () {
    return picked;
  };
};
