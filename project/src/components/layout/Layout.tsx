import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingActions from './FloatingActions';
import EnquiryModal from './EnquiryModal';
import ScrollProgress from '../ui/ScrollProgress';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
};

const Layout: React.FC = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <ScrollToTop />
    <ScrollProgress />
    <Header />
    {/* pb-20 clears the mobile bottom dock */}
    <main className="flex-1 pb-20 lg:pb-0">
      <Outlet />
    </main>
    <Footer />
    <FloatingActions />
    <EnquiryModal />
  </div>
);

export default Layout;
