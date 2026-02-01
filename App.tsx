
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Home, RefreshCw, History, Settings as SettingsIcon, Menu, X } from 'lucide-react';
import { User, AuthState } from './types';
import { db } from './services/db';

// Pages
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ReassignmentPage from './pages/ReassignmentPage';
import HistoryPage from './pages/HistoryPage';
import SettingsModal from './components/SettingsModal';

const Logo = ({ size = "text-lg" }: { size?: string }) => (
  <div className={`logo-container ${size}`}>
    <div className="logo-global">GLOBAL</div>
    <div className="logo-service">SERVICE</div>
  </div>
);

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ user: null });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('logged_user');
    if (storedUser) {
      setAuth({ user: JSON.parse(storedUser) });
    }
  }, []);

  const handleLogin = (user: User) => {
    setAuth({ user });
    sessionStorage.setItem('logged_user', JSON.stringify(user));
    navigate('/home');
  };

  const handleLogout = () => {
    setAuth({ user: null });
    sessionStorage.removeItem('logged_user');
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  if (!auth.user && location.pathname !== '/login') {
    return <Navigate to="/login" replace />;
  }

  if (auth.user && location.pathname === '/login') {
    return <Navigate to="/home" replace />;
  }

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
    const isActive = location.pathname === to;
    return (
      <button
        onClick={() => {
          navigate(to);
          setIsMobileMenuOpen(false);
        }}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
          isActive 
            ? 'bg-blue-50 text-[#153e7e] font-bold shadow-sm' 
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <Icon size={18} />
        <span>{label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {auth.user && (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center space-x-4">
                <button onClick={() => navigate('/home')} className="flex items-center hover:opacity-90 transition-opacity">
                  <Logo size="text-base" />
                </button>
                <nav className="hidden md:flex space-x-1 ml-8">
                  <NavItem to="/home" icon={Home} label="Início" />
                  <NavItem to="/reassignment" icon={RefreshCw} label="Remanejamento" />
                  <NavItem to="/history" icon={History} label="Histórico" />
                </nav>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="p-2 text-gray-400 hover:text-[#153e7e] hover:bg-blue-50 rounded-full transition-colors"
                  title="Configurações"
                >
                  <SettingsIcon size={22} />
                </button>
                <div className="hidden sm:block text-right mr-2">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Logado</p>
                  <p className="text-sm font-black text-slate-800 uppercase">{auth.user.name}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="hidden md:flex items-center space-x-1 text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors font-bold text-sm"
                >
                  <LogOut size={18} />
                  <span>Sair</span>
                </button>
                <button 
                  className="md:hidden p-2 text-gray-500"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 py-2 px-4 shadow-lg animate-in slide-in-from-top duration-200">
              <div className="flex flex-col space-y-2 pb-4">
                <NavItem to="/home" icon={Home} label="Início" />
                <NavItem to="/reassignment" icon={RefreshCw} label="Remanejamento" />
                <NavItem to="/history" icon={History} label="Histórico" />
                <hr className="my-2 border-gray-100" />
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 w-full text-red-500 px-4 py-2 hover:bg-red-50 rounded-lg font-bold"
                >
                  <LogOut size={18} />
                  <span>Sair do Sistema</span>
                </button>
              </div>
            </div>
          )}
        </header>
      )}

      <main className="flex-grow">
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/home" element={<HomePage user={auth.user!} />} />
          <Route path="/reassignment" element={<ReassignmentPage user={auth.user!} />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>

      {isSettingsOpen && (
        <SettingsModal 
          onClose={() => setIsSettingsOpen(false)} 
          onLogout={handleLogout}
        />
      )}

      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
             <div className="logo-container text-[10px] opacity-30 grayscale">
              <div className="logo-global">GLOBAL</div>
              <div className="logo-service">SERVICE</div>
            </div>
          </div>
          <p className="text-gray-400 text-xs font-medium tracking-widest uppercase">© {new Date().getFullYear()} GlobalService - Tecnologia em Gestão de Pessoas</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
