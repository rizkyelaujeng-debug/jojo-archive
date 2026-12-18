import { useState } from 'react';
import {
  Bookmark,
  Compass,
  LogIn,
  LogOut,
  Menu,
  Shield,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWatchlist } from '../../context/WatchlistContext';
import { Button } from '../ui/Button';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { items } = useWatchlist();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#D4AF37]/15 text-[#E8CA64] border border-[#D4AF37]/30'
        : 'text-stone-300 hover:text-[#F5F0E6] hover:bg-stone-800/60 border border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#0D0C0B]/95 backdrop-blur-md border-b border-stone-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-9 h-9 rounded-lg bg-[#D4AF37] text-[#0D0C0B] flex items-center justify-center font-display font-extrabold text-lg tracking-tighter">
            J
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-base tracking-wide text-[#F5F0E6] group-hover:text-[#D4AF37] transition-colors block">
              JOESTAR ARCHIVE
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 block">
              Speedwagon Database
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5">
          <NavLink to="/" end className={navLinkClass}>
            <Compass className="w-4 h-4" />
            <span>Chronicles</span>
          </NavLink>
          <NavLink to="/characters" className={navLinkClass}>
            <Users className="w-4 h-4" />
            <span>Karakter</span>
          </NavLink>
          <NavLink to="/stands" className={navLinkClass}>
            <Zap className="w-4 h-4" />
            <span>Stand</span>
          </NavLink>
          <NavLink to="/watchlist" className={navLinkClass}>
            <Bookmark className="w-4 h-4" />
            <span>Watchlist</span>
            {isAuthenticated && items.length > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 text-[11px] font-semibold rounded-full bg-[#C81D4E] text-white">
                {items.length}
              </span>
            )}
          </NavLink>
        </nav>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <div className="text-right leading-tight">
                <p className="text-xs font-semibold text-[#F5F0E6] flex items-center justify-end gap-1">
                  <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {user.name}
                </p>
                <p className="text-[11px] text-stone-400">
                  {user.standName || 'Stand User'}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline" size="sm">
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Masuk</span>
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  Daftar
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-stone-300 hover:bg-stone-800 hover:text-white cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-800 bg-[#141210] px-4 py-4 space-y-3">
          <div className="flex flex-col gap-1.5">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              <Compass className="w-4 h-4" />
              <span>Chronicles</span>
            </NavLink>
            <NavLink
              to="/characters"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              <Users className="w-4 h-4" />
              <span>Karakter</span>
            </NavLink>
            <NavLink
              to="/stands"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              <Zap className="w-4 h-4" />
              <span>Stand</span>
            </NavLink>
            <NavLink
              to="/watchlist"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              <Bookmark className="w-4 h-4" />
              <span>Watchlist</span>
              {isAuthenticated && items.length > 0 && (
                <span className="ml-auto px-2 py-0.5 text-xs font-semibold rounded-full bg-[#C81D4E] text-white">
                  {items.length}
                </span>
              )}
            </NavLink>
          </div>

          <div className="pt-3 border-t border-stone-800">
            {isAuthenticated && user ? (
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#F5F0E6]">{user.name}</p>
                  <p className="text-xs text-stone-400">
                    {user.standName || 'Stand User'}
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">
                    Masuk
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">
                    Daftar
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
