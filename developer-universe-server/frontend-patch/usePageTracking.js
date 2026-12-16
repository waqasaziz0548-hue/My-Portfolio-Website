// Save as src/hooks/usePageTracking.js, then in App.jsx: import usePageTracking from './hooks/usePageTracking'; and call usePageTracking(); inside App().
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../services/api';
export default function usePageTracking() {
  const { pathname } = useLocation();
  useEffect(() => { trackPageView(pathname); }, [pathname]);
}
