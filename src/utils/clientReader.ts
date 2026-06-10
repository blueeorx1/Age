export const readClientDevice = () => {
  const userAgent = navigator.userAgent;

  // Detect operating system
  let os = 'Unknown OS';
  if (userAgent.indexOf('Windows') !== -1) os = 'Windows';
  else if (userAgent.indexOf('Mac') !== -1) os = 'macOS';
  else if (userAgent.indexOf('Linux') !== -1) os = 'Linux';
  else if (userAgent.indexOf('Android') !== -1) os = 'Android';
  else if (userAgent.indexOf('iPhone') !== -1 || userAgent.indexOf('iPad') !== -1) os = 'iOS';

  // Detect browser
  let browser = 'Unknown Browser';
  if (userAgent.indexOf('Chrome') !== -1) browser = 'Chrome';
  else if (userAgent.indexOf('Firefox') !== -1) browser = 'Firefox';
  else if (userAgent.indexOf('Safari') !== -1) browser = 'Safari';
  else if (userAgent.indexOf('Edge') !== -1) browser = 'Edge';
  else if (userAgent.indexOf('Opera') !== -1) browser = 'Opera';

  // Detect device type
  let deviceType = 'Desktop';
  if (/Mobi|Android/i.test(userAgent)) deviceType = 'Mobile';
  else if (/Tablet|iPad/i.test(userAgent)) deviceType = 'Tablet';

  return `${deviceType} - ${os} - ${browser}`;
};

export const resolveClientAddress = async (): Promise<string> => {
  try {
    // Use a public IP service to get the client's IP
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip || 'Unknown IP';
  } catch (error) {
    console.error('Error getting IP:', error);
    return 'Unknown IP';
  }
};
