import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import AfrikAutoLogo from './AfrikAutoLogo';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = location.pathname.startsWith('/admin');

  const scrollToSection = (id) => {
    if (isAdmin) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-afrik-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link to="/" className="focus:outline-none hover:opacity-90 transition">
          <AfrikAutoLogo size="sm" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-afrik-muted">
          <button
            type="button"
            onClick={() => scrollToSection('accueil')}
            className="hover:text-afrik-black transition"
          >
            Accueil
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('catalogue')}
            className="hover:text-afrik-black transition"
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('location')}
            className="hover:text-afrik-green transition flex items-center gap-1.5"
          >
            <span>Location</span>
            <span className="px-1.5 py-0.5 rounded bg-afrik-green/15 text-afrik-green text-[10px] font-bold uppercase">
              Jour
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('apropos')}
            className="hover:text-afrik-black transition"
          >
            À propos
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {!isAdmin && (
            <button
              type="button"
              onClick={() => scrollToSection('location')}
              className="md:hidden inline-flex items-center px-3 py-2 rounded-xl border border-afrik-border text-afrik-black text-xs font-bold hover:border-afrik-green transition"
            >
              Location
            </button>
          )}
          {!isAdmin ? (
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-afrik-black text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition shadow-sm"
            >
              <Lock className="w-4 h-4 text-afrik-green" />
              <span>Administration</span>
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-afrik-green text-white text-xs sm:text-sm font-semibold hover:bg-afrik-green-hover transition shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voir la vitrine</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
