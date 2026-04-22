import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import RentalsList from './pages/RentalsList';
import RentalDetails from './pages/RentalDetails';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import AddListing from './pages/AddListing';
import AboutUs from './pages/AboutUs';
import HowItWorksPage from './pages/HowItWorksPage';
import CareersPage from './pages/CareersPage';
import PressPage from './pages/PressPage';
import HelpCenter from './pages/HelpCenter';
import SafetyPage from './pages/SafetyPage';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import { rentals } from './data/rentals';
import { initializeDefaultRentals } from './utils/localStorage';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
}

function App() {
  useEffect(() => {
    initializeDefaultRentals(rentals);
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
        <Navbar />
        <main className="flex-grow w-full">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rentals" element={<RentalsList />} />
            <Route path="/rental/:id" element={<RentalDetails />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add-listing" element={<AddListing />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/help-center" element={<HelpCenter />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/safety-guidelines" element={<SafetyPage />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/terms-of-service" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/cookies" element={<Privacy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
