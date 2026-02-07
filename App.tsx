
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CMSData, Theme } from './types';
import { INITIAL_CMS_DATA } from './constants';

// --- Contexts ---
interface CMSContextType {
  data: CMSData;
  updateData: (newData: Partial<CMSData>) => void;
  theme: Theme;
  toggleTheme: () => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) throw new Error("useCMS must be used within CMSProvider");
  return context;
};

// --- Components ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// --- Pages ---
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Donate from './pages/Donate';
import Volunteer from './pages/Volunteer';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminLogin from './pages/Admin/Login';
import Legal from './pages/Legal';

// --- Auth Guard ---
const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  
  useEffect(() => {
    const auth = localStorage.getItem('srlbv_auth');
    setIsAuthenticated(auth === 'true');
  }, []);

  if (isAuthenticated === null) return <div className="min-h-screen flex items-center justify-center dark:bg-slate-900 dark:text-white">Loading...</div>;
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" />;
};

const App: React.FC = () => {
  const [data, setData] = useState<CMSData>(() => {
    const saved = localStorage.getItem('srlbv_cms_data');
    return saved ? JSON.parse(saved) : INITIAL_CMS_DATA;
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('srlbv_theme');
    return (saved as Theme) || 'light';
  });

  useEffect(() => {
    localStorage.setItem('srlbv_cms_data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('srlbv_theme', theme);
    const htmlElement = document.documentElement;
    
    if (theme === 'dark') {
      htmlElement.classList.add('dark');
      htmlElement.classList.remove('light');
    } else {
      htmlElement.classList.remove('dark');
      htmlElement.classList.add('light');
    }
  }, [theme]);

  const updateData = (newData: Partial<CMSData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <CMSContext.Provider value={{ data, updateData, theme, toggleTheme }}>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
          <Routes>
            {/* Admin Routes (No Layout) */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />

            {/* Public Routes (With Layout) */}
            <Route path="/*" element={
              <>
                <Navbar />
                <div className="pt-20">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/programs" element={<Programs />} />
                    <Route path="/donate" element={<Donate />} />
                    <Route path="/volunteer" element={<Volunteer />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/legal" element={<Legal />} />
                    <Route path="*" element={<div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 dark:bg-slate-900">
                      <h1 className="text-6xl font-bold mb-4 dark:text-white">404</h1>
                      <p className="text-xl text-slate-500 dark:text-slate-400 mb-8">Page not found.</p>
                      <a href="/" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">Go Home</a>
                    </div>} />
                  </Routes>
                </div>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </CMSContext.Provider>
  );
};

export default App;
