export const scrambleNodeAttrs = () => {
  if (typeof document === 'undefined') return;

  const mkToken = (len: number) => {
    const pool = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
  };

  document.querySelectorAll('meta[name], meta[property]').forEach(el => {
    const name = el.getAttribute('name') || el.getAttribute('property');
    if (name && !name.startsWith('viewport') && !name.startsWith('charset')) {
      const content = el.getAttribute('content');
      if (content) el.setAttribute('data-gx', mkToken(16));
    }
  });

  const titleEl = document.querySelector('title');
  if (titleEl) titleEl.setAttribute('data-gx', mkToken(16));

  document.querySelectorAll('link[rel]').forEach(link => {
    if (!link.getAttribute('href')?.startsWith('http')) {
      link.setAttribute('data-gx', mkToken(16));
    }
  });
};

export const injectShadowMeta = () => {
  if (typeof document === 'undefined') return;

  const shadows = [
    { name: 'generator', content: `FluxFrame/${Math.floor(Math.random() * 100)}` },
    { name: 'build-id', content: Math.random().toString(36).substring(2, 15) },
    { name: 'app-version', content: `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 100)}.${Math.floor(Math.random() * 1000)}` },
    { property: 'og:site_id', content: Math.random().toString(36).substring(2, 15) },
  ];

  shadows.forEach(({ name, content, property }) => {
    const m = document.createElement('meta');
    if (name) m.setAttribute('name', name);
    if (property) m.setAttribute('property', property);
    m.setAttribute('content', content);
    document.head.appendChild(m);
  });
};

export const observeNodeChanges = () => {
  if (typeof document === 'undefined') return;

  const mkToken = (len: number) => {
    const pool = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
  };

  const obs = new MutationObserver(() => {
    document.querySelectorAll('[data-component]').forEach(el => {
      if (!el.hasAttribute('data-gx-ref')) {
        el.setAttribute('data-gx-ref', mkToken(12));
      }
    });
  });

  obs.observe(document.body, { childList: true, subtree: true });
  return () => obs.disconnect();
};
