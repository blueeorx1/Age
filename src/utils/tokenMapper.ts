type ClassMap = Record<string, string>;

const generateRandomClass = (prefix: string = ''): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  const length = 8 + Math.floor(Math.random() * 4);
  let result = prefix || chars.charAt(Math.floor(Math.random() * chars.length));

  for (let i = prefix ? 0 : 1; i < length; i++) {
    if (Math.random() > 0.7 && i > 0) {
      result += '-';
    }
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
};

class ClassRandomizer {
  private classMap: ClassMap = {};
  private reverseMap: ClassMap = {};
  private initialized: boolean = false;

  initialize() {
    if (this.initialized) return;

    const commonClasses = [
      'container',
      'header',
      'footer',
      'nav',
      'main',
      'content',
      'sidebar',
      'button',
      'input',
      'form',
      'card',
      'modal',
      'overlay',
      'menu',
      'item',
      'link',
      'text',
      'title',
      'description',
      'image',
      'icon',
      'list',
      'grid',
      'flex',
      'wrapper',
      'section',
      'article',
      'aside',
      'dialog',
      'alert',
      'badge',
      'label',
      'tag',
      'chip',
      'avatar',
      'tooltip',
      'dropdown',
      'select',
      'checkbox',
      'radio',
      'switch',
      'slider',
      'progress',
      'spinner',
      'loader',
      'divider',
      'separator',
      'spacer',
    ];

    commonClasses.forEach(cls => {
      const randomClass = generateRandomClass();
      this.classMap[cls] = randomClass;
      this.reverseMap[randomClass] = cls;
    });

    this.initialized = true;
  }

  getRandomClass(originalClass: string): string {
    if (!this.initialized) this.initialize();

    if (this.classMap[originalClass]) {
      return this.classMap[originalClass];
    }

    const randomClass = generateRandomClass();
    this.classMap[originalClass] = randomClass;
    this.reverseMap[randomClass] = originalClass;

    return randomClass;
  }

  getOriginalClass(randomClass: string): string {
    return this.reverseMap[randomClass] || randomClass;
  }

  randomizeClasses(classNames: string): string {
    if (!classNames) return '';

    const classes = classNames.split(' ');
    const randomized = classes.map(cls => {
      if (cls.startsWith('bg-') ||
          cls.startsWith('text-') ||
          cls.startsWith('p-') ||
          cls.startsWith('m-') ||
          cls.startsWith('w-') ||
          cls.startsWith('h-') ||
          cls.startsWith('flex') ||
          cls.startsWith('grid') ||
          cls.startsWith('rounded') ||
          cls.startsWith('border') ||
          cls.startsWith('shadow')) {
        return cls;
      }

      return this.getRandomClass(cls);
    });

    return randomized.join(' ');
  }

  clear() {
    this.classMap = {};
    this.reverseMap = {};
    this.initialized = false;
  }
}

export const tokenMapper = new ClassRandomizer();

export const mp = (classNames: string): string => {
  return tokenMapper.randomizeClasses(classNames);
};

export const initTokenMapping = () => {
  tokenMapper.initialize();

  if (typeof window !== 'undefined') {
    (window as any).__tokenMapper = tokenMapper;
  }
};
