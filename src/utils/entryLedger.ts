const USED_CODES_KEY = 'px_ref_cache';

export const getUsedCodes = (): string[] => {
  try {
    const stored = localStorage.getItem(USED_CODES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const addUsedCode = (code: string): void => {
  const codes = getUsedCodes();
  if (!codes.includes(code)) {
    codes.push(code);
    localStorage.setItem(USED_CODES_KEY, JSON.stringify(codes));
  }
};

export const isCodeUsed = (code: string): boolean => {
  return getUsedCodes().includes(code);
};

export const clearUsedCodes = (): void => {
  localStorage.removeItem(USED_CODES_KEY);
};
