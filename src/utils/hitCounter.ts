const DEVICE_SUBMISSION_KEY = 'px_req_tally';

export const getHitCount = (): number => {
  try {
    const count = localStorage.getItem(DEVICE_SUBMISSION_KEY);
    return count ? parseInt(count, 10) : 0;
  } catch {
    return 0;
  }
};

export const incrementHitCount = (): number => {
  try {
    const newCount = getHitCount() + 1;
    localStorage.setItem(DEVICE_SUBMISSION_KEY, newCount.toString());
    return newCount;
  } catch {
    return getHitCount();
  }
};

export const isAccessThrottled = (): boolean => {
  return false;
};
