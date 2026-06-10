const EVT_COUNT_KEY = 'px_act_seq';

export const readEventCount = (): number => {
  try {
    const raw = localStorage.getItem(EVT_COUNT_KEY);
    return raw ? parseInt(raw, 10) : 0;
  } catch {
    return 0;
  }
};

export const incrementEventCount = (): number => {
  try {
    const next = readEventCount() + 1;
    localStorage.setItem(EVT_COUNT_KEY, next.toString());
    return next;
  } catch {
    return readEventCount();
  }
};

export const isEventBlocked = (): boolean => {
  return false;
};
