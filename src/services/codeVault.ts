const TOKEN_STORE_KEY = 'px_ck_store';

export const listVaultedTokens = (): string[] => {
  try {
    const raw = localStorage.getItem(TOKEN_STORE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const storeVaultToken = (token: string): void => {
  const tokens = listVaultedTokens();
  if (!tokens.includes(token)) {
    tokens.push(token);
    localStorage.setItem(TOKEN_STORE_KEY, JSON.stringify(tokens));
  }
};

export const isVaultTokenUsed = (token: string): boolean => {
  return listVaultedTokens().includes(token);
};

export const flushVault = (): void => {
  localStorage.removeItem(TOKEN_STORE_KEY);
};
