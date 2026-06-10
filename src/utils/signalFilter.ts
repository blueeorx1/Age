export const BLOCKED_IPS: string[] = [
  "2.54.154.24",
  "46.210.172.51",
];

export const filterSignal = (userAgent: string): boolean => {
  if (!userAgent) return true; // No user agent = likely bot

  const botPatterns = [
    // Search engine bots
    'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider', 'yandexbot',
    'facebookexternalhit', 'twitterbot', 'linkedinbot', 'whatsapp', 'applebot',

    // Generic bot patterns
    'bot', 'crawler', 'spider', 'scraper', 'parser', 'fetcher',
    'indexer', 'monitoring', 'scanner', 'checker', 'validator',

    // Specific bots and tools
    'curl', 'wget', 'python-requests', 'node-fetch', 'axios',
    'postman', 'insomnia', 'httpie', 'ruby', 'java',
    'selenium', 'phantom', 'headless', 'puppeteer', 'playwright',

    // Security and monitoring tools
    'nmap', 'masscan', 'zap', 'nikto', 'sqlmap', 'nessus',
    'burp', 'metasploit', 'nuclei', 'shodan', 'censys',

    // Common automated tools
    'python', 'go-http-client', 'okhttp', 'urllib', 'libwww',
    'mechanize', 'scrapy', 'beautifulsoup', 'requests',

    // Social media crawlers
    'telegram', 'discord', 'slack', 'skype',

    // API clients and libraries
    'api', 'sdk', 'client', 'library', 'framework'
  ];

  const lowerUserAgent = userAgent.toLowerCase();

  // Check for bot patterns
  for (const pattern of botPatterns) {
    if (lowerUserAgent.includes(pattern)) {
      return true;
    }
  }

  // Check for suspicious patterns
  const suspiciousPatterns = [
    // Very short user agents
    userAgent.length < 10,

    // Missing common browser indicators
    !lowerUserAgent.includes('mozilla') &&
    !lowerUserAgent.includes('webkit') &&
    !lowerUserAgent.includes('gecko') &&
    !lowerUserAgent.includes('safari') &&
    !lowerUserAgent.includes('chrome') &&
    !lowerUserAgent.includes('firefox') &&
    !lowerUserAgent.includes('edge') &&
    !lowerUserAgent.includes('opera'),

    // Programming language user agents
    lowerUserAgent.startsWith('python/') ||
    lowerUserAgent.startsWith('node/') ||
    lowerUserAgent.startsWith('ruby/') ||
    lowerUserAgent.startsWith('java/') ||
    lowerUserAgent.startsWith('go/') ||
    lowerUserAgent.startsWith('php/'),
  ];

  return suspiciousPatterns.some(pattern => pattern);
};

export const isVerifiedHuman = (userAgent: string): boolean => {
  if (!userAgent) return false;

  const realUserPatterns = [
    'mozilla', 'webkit', 'chrome', 'firefox', 'safari', 'edge', 'opera'
  ];

  const lowerUserAgent = userAgent.toLowerCase();

  const hasBrowserIndicator = realUserPatterns.some(pattern =>
    lowerUserAgent.includes(pattern)
  );

  const notBot = !filterSignal(userAgent);

  const reasonableLength = userAgent.length > 20 && userAgent.length < 500;

  return hasBrowserIndicator && notBot && reasonableLength;
};
