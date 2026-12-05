import React, { Suspense, lazy, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './src/pages/Home';

const WeDayDetails = lazy(() => import('./src/pages/WeDayDetails'));
const HotelDetails = lazy(() => import('./src/pages/HotelDetails'));
const SchoolDetails = lazy(() => import('./src/pages/SchoolDetails'));
const POSDetails = lazy(() => import('./src/pages/POSDetails'));
const NotFound = lazy(() => import('./src/pages/NotFound'));

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-[#080A12] flex items-center justify-center text-[#94A3B8] text-sm">
    Loading view...
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#080A12] text-[#F8FAFC] font-sans">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/weday" element={<WeDayDetails />} />
            <Route path="/projects/hotel" element={<HotelDetails />} />
            <Route path="/projects/school" element={<SchoolDetails />} />
            <Route path="/projects/pos" element={<POSDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <ToastContainer
          position="bottom-right"
          theme="dark"
          autoClose={3500}
          newestOnTop
          closeOnClick
          pauseOnHover
          toastStyle={{
            backgroundColor: '#151B30',
            color: '#F8FAFC',
            border: '1px solid rgba(148, 163, 184, 0.16)',
          }}
        />
      </div>
    </Router>
  );
};

export default App;