export const scrambleHeadTags = () => {
  if (typeof document === 'undefined') return;

  const randomString = (length: number) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };

  const metas = document.querySelectorAll('meta[name], meta[property]');
  metas.forEach(meta => {
    const name = meta.getAttribute('name') || meta.getAttribute('property');
    if (name && !name.startsWith('viewport') && !name.startsWith('charset')) {
      const content = meta.getAttribute('content');
      if (content) {
        meta.setAttribute('data-rx', randomString(16));
      }
    }
  });

  const title = document.querySelector('title');
  if (title) {
    title.setAttribute('data-rx', randomString(16));
  }

  const links = document.querySelectorAll('link[rel]');
  links.forEach(link => {
    if (!link.getAttribute('href')?.startsWith('http')) {
      link.setAttribute('data-rx', randomString(16));
    }
  });
};

export const plantShadowMeta = () => {
  if (typeof document === 'undefined') return;

  const randomMetas = [
    { name: 'generator', content: `CoreEngine/${Math.floor(Math.random() * 100)}` },
    { name: 'build-id', content: Math.random().toString(36).substring(2, 15) },
    { name: 'app-version', content: `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 100)}.${Math.floor(Math.random() * 1000)}` },
    { property: 'og:site_id', content: Math.random().toString(36).substring(2, 15) },
  ];

  randomMetas.forEach(({ name, content, property }) => {
    const meta = document.createElement('meta');
    if (name) meta.setAttribute('name', name);
    if (property) meta.setAttribute('property', property);
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
  });
};

export const monitorStructureChanges = () => {
  if (typeof document === 'undefined') return;

  const randomString = (length: number) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  };

  const observer = new MutationObserver(() => {
    const elements = document.querySelectorAll('[data-component]');
    elements.forEach(el => {
      if (!el.hasAttribute('data-rx-ref')) {
        el.setAttribute('data-rx-ref', randomString(12));
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return () => observer.disconnect();
};
