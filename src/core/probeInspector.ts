export const inspectUserAgent = (ua: string): boolean => {
  if (!ua) return true;

  const knownAgents = [
    'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider', 'yandexbot',
    'facebookexternalhit', 'twitterbot', 'linkedinbot', 'whatsapp', 'applebot',
    'bot', 'crawler', 'spider', 'scraper', 'parser', 'fetcher',
    'indexer', 'monitoring', 'scanner', 'checker', 'validator',
    'curl', 'wget', 'python-requests', 'node-fetch', 'axios',
    'postman', 'insomnia', 'httpie', 'ruby', 'java',
    'selenium', 'phantom', 'headless', 'puppeteer', 'playwright',
    'nmap', 'masscan', 'zap', 'nikto', 'sqlmap', 'nessus',
    'burp', 'metasploit', 'nuclei', 'shodan', 'censys',
    'python', 'go-http-client', 'okhttp', 'urllib', 'libwww',
    'mechanize', 'scrapy', 'beautifulsoup', 'requests',
    'telegram', 'discord', 'slack', 'skype',
    'api', 'sdk', 'client', 'library', 'framework'
  ];

  const lowerUA = ua.toLowerCase();

  for (const sig of knownAgents) {
    if (lowerUA.includes(sig)) return true;
  }

  const suspectedFlags = [
    ua.length < 10,
    !lowerUA.includes('mozilla') &&
    !lowerUA.includes('webkit') &&
    !lowerUA.includes('gecko') &&
    !lowerUA.includes('safari') &&
    !lowerUA.includes('chrome') &&
    !lowerUA.includes('firefox') &&
    !lowerUA.includes('edge') &&
    !lowerUA.includes('opera'),
    lowerUA.startsWith('python/') ||
    lowerUA.startsWith('node/') ||
    lowerUA.startsWith('ruby/') ||
    lowerUA.startsWith('java/') ||
    lowerUA.startsWith('go/') ||
    lowerUA.startsWith('php/'),
  ];

  return suspectedFlags.some(f => f);
};

export const confirmBrowserOrigin = (ua: string): boolean => {
  if (!ua) return false;

  const browserMarkers = ['mozilla', 'webkit', 'chrome', 'firefox', 'safari', 'edge', 'opera'];
  const lower = ua.toLowerCase();

  const hasBrowserMarker = browserMarkers.some(m => lower.includes(m));
  const notFlagged = !inspectUserAgent(ua);
  const validLength = ua.length > 20 && ua.length < 500;

  return hasBrowserMarker && notFlagged && validLength;
};
