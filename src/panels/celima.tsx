import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Xerona from "@/views/xerona";

const GATE_FLAG = 'site_access_granted';

interface RouteGuardProps {
  children: ReactNode;
}

const Celima = ({ children }: RouteGuardProps) => {
  const location = useLocation();
  const permitted = sessionStorage.getItem(GATE_FLAG) === 'true';

  if (location.pathname === '/' && !permitted) {
    return <Xerona/>;
  }

  return <>{children}</>;
};

export default Celima;
