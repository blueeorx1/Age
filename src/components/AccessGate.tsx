import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Maintenance from '@/pages/Maintenance';

const ACCESS_KEY = 'site_access_granted';

interface AccessGateProps {
  children: ReactNode;
}

const AccessGate = ({ children }: AccessGateProps) => {
  const location = useLocation();
  const hasAccess = sessionStorage.getItem(ACCESS_KEY) === 'true';

  if (location.pathname === '/' && !hasAccess) {
    return <Maintenance />;
  }

  return <>{children}</>;
};

export default AccessGate;
