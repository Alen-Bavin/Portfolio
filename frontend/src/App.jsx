import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';
import Experience from './pages/Experience';
import GridBackground from './components/GridBackground';
import AdminModal from './components/AdminModal';
import { AdminProvider } from './context/AdminContext';

const PublicLayout = ({ children }) => (
  <div className="min-h-screen text-slate-900 font-sans flex flex-col relative selection:bg-indigo-200">
    <GridBackground />
    <Navbar />
    <AdminModal />
    <main className="container mx-auto px-6 py-12 flex-grow z-10">
      {children}
    </main>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/projects" element={<PublicLayout><Projects /></PublicLayout>} />
        <Route path="/achievements" element={<PublicLayout><Achievements /></PublicLayout>} />
        <Route path="/experience-education" element={<PublicLayout><Experience /></PublicLayout>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AdminProvider>
  );
}