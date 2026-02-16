
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import ProtectedRoute from './components/ProtectedRoute';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import NewsManage from './pages/admin/NewsManage';
import ServicesManage from './pages/admin/ServicesManage';
import AnnouncementsManage from './pages/admin/AnnouncementsManage';
import UsersManage from './pages/admin/UsersManage';
import LeadershipManage from './pages/admin/LeadershipManage';
import AboutManage from './pages/admin/AboutManage';
import ContactManage from './pages/admin/ContactManage';
import SettingsManage from './pages/admin/SettingsManage';
import News from './pages/News';
import Services from './pages/Services';
import Announcements from './pages/Announcements';
import About from './pages/About';
import Leadership from './pages/Leadership';
import Contact from './pages/Contact';




// Professional SVG Fallback for the Authority
export const DEFAULT_LOGO_SVG = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMwMDMzNjYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwMDY2Y2MiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNTYiIHI9IjI1NiIgZmlsbD0idXJsKCNhKSIvPjxwYXRoIGQ9Ik0zOTIgMTYwaC02NHYtMTZoNjR6bS04MCAwaC02NHYtMTZoNjR6bS04MCAwaC02NHYtMTZoNjR6bS04MCAwaC02NHYtMTZoNjR6bTMyIDMySDk2djMyMmgzMjBWMTkyek0yNTYgNDI0Yy02Ni4yIDAtMTIwLTUzLjgtMTIwLTEyMHM1My44LTEyMCAxMjAtMTIwIDEyMCA1My44IDEyMCAxMjAtNTMuOCAxMjAtMTIwIDEyMHptMC0xOTJjLTM5LjcgMC03MiAzMi4zLTcyIDcyczMyLjMgNzIgNzIgNzIgNzItMzIuMyA3Mi03Mi0zMi4zLTcyLTcyLTcyem0wIDEyOGMtMzAuOSAwLTU2LTI1LjEtNTYtNTZzMjUuMS01NiA1Ni01NiA1NiAyNS4xIDU2IDU2LTI1LjEgNTYtNTYgNTZ6IiBmaWxsPSIjZmZmIi8+PC9zdmc+`;

export const LOGO_URL = 'images/logo.jpg'; 

const SplashScreen = () => (
  <div className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center animate-out fade-out duration-1000 delay-[2000ms] fill-mode-forwards">
    <div className="relative">
      <div className="absolute inset-0 rounded-full border-4 border-blue-50 border-t-blue-600 animate-spin"></div>
      <img 
        src="images/logo.jpg" 
        alt="Bureau Logo" 
        className="w-32 h-32 md:w-48 md:h-48 object-contain p-2"
        onError={(e) => {
          (e.target as HTMLImageElement).src = DEFAULT_LOGO_SVG;
        }}
      />
    </div>
    <h2 className="mt-8 text-xl font-bold text-blue-900 tracking-wide uppercase text-center max-w-xs px-4">
      Central Ethiopia Regional State <br/> Transport & Road Development Bureau
    </h2>
    <div className="mt-4 flex space-x-1">
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
    </div>
  </div>
);

const PublicLayout = ({ children }: { children?: React.ReactNode }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

const AdminLayout = ({ children }: { children?: React.ReactNode }) => (
  <div className="flex bg-gray-50 min-h-screen">
    <Sidebar />
    <div className="flex-grow flex flex-col">
      <header className="bg-transparent backdrop-blur-md h-16 flex items-center justify-between px-8 sticky top-0 z-40">
        <div className="flex items-center space-x-2 text-sm text-gray-500">
           <span className="font-medium">Management Console</span>
           <span className="text-gray-300">/</span>
           <span className="font-semibold text-gray-800">Operational Dashboard</span>
        </div>
        <div className="flex items-center space-x-4">
           <div className="hidden sm:flex items-center bg-white/50 backdrop-blur-sm rounded-xl px-3 py-2 space-x-2 border border-gray-100 shadow-sm">
              <i className="fa-solid fa-magnifying-glass text-gray-400 text-xs"></i>
              <input type="text" placeholder="Global search..." className="bg-transparent border-none outline-none text-xs w-32 focus:w-48 transition-all" />
           </div>
           <button className="p-2.5 bg-white/50 rounded-xl border border-gray-100 text-gray-400 hover:text-blue-600 transition-all relative shadow-sm">
              <i className="fa-solid fa-bell"></i>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
           </button>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto">
        {children}
      </main>
    </div>
  </div>
);

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <AuthProvider>
        {showSplash && <SplashScreen />}
        <Router>
          <Routes>
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/news" element={<PublicLayout><News /></PublicLayout>} />
            <Route path="/announcements" element={<PublicLayout><Announcements /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
<Route path="/leadership" element={<PublicLayout><Leadership /></PublicLayout>} />
<Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
              <Route path="/admin/news" element={<AdminLayout><NewsManage /></AdminLayout>} />
              <Route path="/admin/services" element={<AdminLayout><ServicesManage /></AdminLayout>} />
              <Route path="/admin/users" element={<AdminLayout><UsersManage /></AdminLayout>} />
              <Route path="/admin/announcements" element={<AdminLayout><AnnouncementsManage /></AdminLayout>} />
              <Route path="/admin/leadership" element={<AdminLayout><LeadershipManage /></AdminLayout>} />
<Route path="/admin/about" element={<AdminLayout><AboutManage /></AdminLayout>} />
<Route path="/admin/contact" element={<AdminLayout><ContactManage /></AdminLayout>} />
              <Route path="/admin/settings" element={<AdminLayout><SettingsManage /></AdminLayout>} />
              
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
