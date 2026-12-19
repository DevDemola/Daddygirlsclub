import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgrammesPage from './pages/ProgrammesPage';
import ImpactPage from './pages/ImpactPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import ContactPage from './pages/ContactPage';
import DonatePage from './pages/DonatePage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/home/Homepage.html" element={<Navigate to="/" replace />} />
        <Route path="/about/AboutUs.html" element={<Navigate to="/about" replace />} />
        <Route path="/programmes/OurProgrammes.html" element={<Navigate to="/programmes" replace />} />
        <Route path="/impact/OurImpact.html" element={<Navigate to="/impact" replace />} />
        <Route path="/get-involved/GetInvolved.html" element={<Navigate to="/get-involved" replace />} />
        <Route path="/contact/ContactUs.html" element={<Navigate to="/contact" replace />} />
        <Route path="/donate/Donate.html" element={<Navigate to="/donate" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
