type TokenMap = Record<string, string>;

const buildToken = (pfx: string = ''): string => {
  const alpha = 'abcdefghijklmnopqrstuvwxyz';
  const len = 8 + Math.floor(Math.random() * 4);
  let out = pfx || alpha.charAt(Math.floor(Math.random() * alpha.length));

  for (let i = pfx ? 0 : 1; i < len; i++) {
    if (Math.random() > 0.7 && i > 0) out += '-';
    out += alpha.charAt(Math.floor(Math.random() * alpha.length));
  }

  return out;
};

class LabelRandomizer {
  private fwd: TokenMap = {};
  private rev: TokenMap = {};
  private ready = false;

  boot() {
    if (this.ready) return;

    const base = [
      'container', 'header', 'footer', 'nav', 'main', 'content', 'sidebar',
      'button', 'input', 'form', 'card', 'modal', 'overlay', 'menu', 'item',
      'link', 'text', 'title', 'description', 'image', 'icon', 'list', 'grid',
      'flex', 'wrapper', 'section', 'article', 'aside', 'dialog', 'alert',
      'badge', 'label', 'tag', 'chip', 'avatar', 'tooltip', 'dropdown',
      'select', 'checkbox', 'radio', 'switch', 'slider', 'progress',
      'spinner', 'loader', 'divider', 'separator', 'spacer',
    ];

    base.forEach(n => {
      const t = buildToken();
      this.fwd[n] = t;
      this.rev[t] = n;
    });

    this.ready = true;
  }

  resolve(original: string): string {
    if (!this.ready) this.boot();
    if (this.fwd[original]) return this.fwd[original];
    const t = buildToken();
    this.fwd[original] = t;
    this.rev[t] = original;
    return t;
  }

  original(token: string): string {
    return this.rev[token] || token;
  }

  transform(classStr: string): string {
    if (!classStr) return '';
    return classStr.split(' ').map(cls => {
      if (
        cls.startsWith('bg-') || cls.startsWith('text-') ||
        cls.startsWith('p-') || cls.startsWith('m-') ||
        cls.startsWith('w-') || cls.startsWith('h-') ||
        cls.startsWith('flex') || cls.startsWith('grid') ||
        cls.startsWith('rounded') || cls.startsWith('border') ||
        cls.startsWith('shadow')
      ) return cls;
      return this.resolve(cls);
    }).join(' ');
  }

  reset() {
    this.fwd = {};
    this.rev = {};
    this.ready = false;
  }
}

export const tagMorpher = new LabelRandomizer();

export const tm = (cls: string): string => tagMorpher.transform(cls);

export const initTagMorphing = () => {
  tagMorpher.boot();
  if (typeof window !== 'undefined') {
    (window as any).__tagMorpher = tagMorpher;
  }
};
