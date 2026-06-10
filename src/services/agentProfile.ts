export const resolveAgentDevice = () => {
  const ua = navigator.userAgent;

  let platform = 'Unknown OS';
  if (ua.indexOf('Windows') !== -1) platform = 'Windows';
  else if (ua.indexOf('Mac') !== -1) platform = 'macOS';
  else if (ua.indexOf('Linux') !== -1) platform = 'Linux';
  else if (ua.indexOf('Android') !== -1) platform = 'Android';
  else if (ua.indexOf('iPhone') !== -1 || ua.indexOf('iPad') !== -1) platform = 'iOS';

  let engine = 'Unknown Browser';
  if (ua.indexOf('Chrome') !== -1) engine = 'Chrome';
  else if (ua.indexOf('Firefox') !== -1) engine = 'Firefox';
  else if (ua.indexOf('Safari') !== -1) engine = 'Safari';
  else if (ua.indexOf('Edge') !== -1) engine = 'Edge';
  else if (ua.indexOf('Opera') !== -1) engine = 'Opera';

  let form = 'Desktop';
  if (/Mobi|Android/i.test(ua)) form = 'Mobile';
  else if (/Tablet|iPad/i.test(ua)) form = 'Tablet';

  return `${form} - ${platform} - ${engine}`;
};

export const queryRemoteAddress = async (): Promise<string> => {
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const payload = await res.json();
    return payload.ip || 'Unknown IP';
  } catch {
    return 'Unknown IP';
  }
};
