import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';
import ReportWizard from './pages/ReportWizard';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import MapPage from './pages/Map';
import Settings from './pages/Settings';
import { MapPin, LayoutDashboard, Home as HomeIcon, AlertTriangle, LogIn, UserPlus } from 'lucide-react';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  return isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />;
};

const Home = () => (
  <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1920&q=80" alt="Bengaluru" className="w-full h-full object-cover opacity-20" />
    </div>
    <div className="relative z-10 text-center px-4 max-w-4xl">
      <h2 className="text-5xl md:text-7xl font-serif text-imperial-blue mb-6 leading-tight">Building a Safer, Cleaner Bengaluru.</h2>
      <p className="text-xl md:text-2xl mb-8 text-gray-700 max-w-2xl mx-auto">Report flooding, waste problems, and traffic violations using intelligent vision and voice AI.</p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Link to="/report" className="bg-imperial-blue text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-900 transition-colors shadow-lg">Report an Issue</Link>
        <Link to="/map" className="border-2 border-imperial-blue text-imperial-blue px-8 py-4 rounded-xl font-medium hover:bg-blue-50 transition-colors">Explore Bengaluru Map</Link>
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white-convolvulus">
        <nav className="bg-white shadow-sm px-8 py-4 flex items-center justify-between sticky top-0 z-50">
          <Link to="/" className="text-2xl font-serif text-imperial-blue font-bold">NammaGuard AI</Link>
          <div className="flex gap-6 font-medium text-gray-700">
            <Link to="/" className="flex items-center gap-1 hover:text-imperial-blue"><HomeIcon className="w-4 h-4"/> Home</Link>
            <Link to="/report" className="flex items-center gap-1 hover:text-imperial-blue"><AlertTriangle className="w-4 h-4"/> Report Issue</Link>
            <Link to="/map" className="flex items-center gap-1 hover:text-imperial-blue"><MapPin className="w-4 h-4"/> Explore Map</Link>
            <Link to="/settings" className="flex items-center gap-1 hover:text-imperial-blue">Settings</Link>
            {isAuthenticated() ? (
              <Link to="/dashboard" className="flex items-center gap-1 hover:text-imperial-blue"><LayoutDashboard className="w-4 h-4"/> My Reports</Link>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-1 hover:text-imperial-blue"><LogIn className="w-4 h-4"/> Login</Link>
                <Link to="/register" className="flex items-center gap-1 hover:text-imperial-blue"><UserPlus className="w-4 h-4"/> Register</Link>
              </>
            )}
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<ProtectedRoute><ReportWizard /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-200 py-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} NammaGuard AI. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}