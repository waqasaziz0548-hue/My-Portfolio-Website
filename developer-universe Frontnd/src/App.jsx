
import { Suspense, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import GalaxyBackground from './components/universe/GalaxyBackground';
import ScrollProgress from './components/common/ScrollProgress';
import CustomCursor from './components/common/CustomCursor';
import LoadingScreen from './components/common/LoadingScreen';
import { trackPageView } from './services/api';

export default function App() {
  const location = useLocation();
  const lastTrackedPath = useRef('');

  // Admin pages use a separate layout.
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Automatically track public page views.
  useEffect(() => {
    const path = location.pathname;

    // Do not track admin pages.
    if (path.startsWith('/admin')) return;

    // Prevent duplicate tracking of the same path.
    if (lastTrackedPath.current === path) return;

    lastTrackedPath.current = path;
    trackPageView(path);
  }, [location.pathname]);

  return (
    <>
      {!isAdminRoute && (
        <>
          <a className="skip" href="#main">
            Skip to content
          </a>

          <GalaxyBackground />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
        </>
      )}

      <main id="main">
        <Suspense fallback={<LoadingScreen />}>
          <AppRoutes />
        </Suspense>
      </main>

      {!isAdminRoute && <Footer />}
    </>
  );
}
