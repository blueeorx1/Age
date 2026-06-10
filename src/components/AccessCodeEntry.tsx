import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Index from '@/pages/Index';
import NotFound from '@/pages/NotFound';

const ACCESS_KEY = 'site_access_granted';
const FOUR_DIGIT_REGEX = /^\d{4}$/;

const AccessCodeEntry = () => {
  const { code } = useParams<{ code: string }>();
  const isFourDigitCode = code ? FOUR_DIGIT_REGEX.test(code) : false;

  useEffect(() => {
    if (isFourDigitCode) {
      sessionStorage.setItem(ACCESS_KEY, 'true');
    }
  }, [isFourDigitCode]);

  if (isFourDigitCode) {
    return <Index />;
  }

  return <NotFound />;
};

export default AccessCodeEntry;
