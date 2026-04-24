import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, LogOut, User, Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between transition-all duration-300">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 gradient-bg rounded-xl shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-display font-bold gradient-text">HealthFlow</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {user ? (
            <>
              <Link to="/dashboard" className="font-medium hover:text-primary-500 transition-colors">Dashboard</Link>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsDark(!isDark)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <button onClick={handleLogout} className="text-xs text-slate-500 hover:text-red-500 transition-colors">Logout</button>
                  </div>
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {user.name.charAt(0)}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsDark(!isDark)}
                className="p-2 mr-4 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <Link to="/login" className="font-medium hover:text-primary-500 transition-colors">Login</Link>
              <Link to="/register" className="btn-primary">Get Started</Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden mt-2 glass rounded-2xl p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="font-medium">Dashboard</Link>
              <hr className="border-slate-200 dark:border-slate-800" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold shadow-md">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <button onClick={handleLogout} className="text-sm text-red-500">Logout</button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="font-medium">Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)} className="btn-primary text-center">Get Started</Link>
            </>
          )}
        </div>
      )}
      </nav>
      {/* Spacer for fixed navbar */}
      <div className="h-20 md:h-28"></div>
    </>
  );
};

export default Navbar;
