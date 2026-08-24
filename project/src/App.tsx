import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { EnquiryProvider } from './context/EnquiryContext';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DestinationsPage from './pages/DestinationsPage';
import PackagesPage from './pages/PackagesPage';
import PackageDetailPage from './pages/PackageDetailPage';
import GroupToursPage from './pages/GroupToursPage';
import HoneymoonPage from './pages/HoneymoonPage';
import GoaPage from './pages/GoaPage';
import StayPage from './pages/StayPage';
import ExperiencesPage from './pages/ExperiencesPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <EnquiryProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/packages/:slug" element={<PackageDetailPage />} />
            <Route path="/group-tours" element={<GroupToursPage />} />
            <Route path="/honeymoon" element={<HoneymoonPage />} />
            <Route path="/goa" element={<GoaPage />} />
            <Route path="/stay" element={<StayPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </EnquiryProvider>
    </BrowserRouter>
  );
}

export default App;
