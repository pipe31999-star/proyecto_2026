import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Catálogo', href: '/catalog' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Contacto', href: '/#contacto' },
];

export default function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes underlineSlide {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes mobileSlideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nav-link {
          position: relative;
          overflow: hidden;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #1e40af;
          transition: width 0.3s ease-out;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .header-top {
          animation: slideDown 0.5s ease-out;
        }
        .mobile-menu {
          animation: mobileSlideIn 0.3s ease-out;
        }
        .nav-btn {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .nav-btn:hover {
          transform: translateY(-2px);
        }
        .nav-btn:active {
          transform: translateY(0px);
        }
      `}</style>
      <header className="header-top sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="CALZADO J&R" className="h-16 w-16 object-contain" />
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link text-black-600 hover:text-blue-800 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Botones desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/auth/register"
              className="nav-btn px-4 py-2 border border-blue-800 text-blue-800 rounded-lg font-medium hover:bg-blue-50"
            >
              Regístrate
            </Link>
            <Link
              to="/auth/login"
              className="nav-btn px-4 py-2 bg-blue-800 text-white rounded-lg font-medium hover:bg-blue-900"
            >
              Ingresar
            </Link>
          </div>

          {/* Burger mobile */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Menú mobile */}
        {menuOpen && (
          <div className="mobile-menu md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-600 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <>
              <div className="mt-2 pt-2 border-t border-gray-100" />
              <Link
                to="/auth/register"
                className="nav-btn flex items-center justify-center px-4 py-2 border border-blue-800 text-blue-800 rounded-lg font-medium hover:bg-blue-50"
                onClick={() => setMenuOpen(false)}
              >
                Regístrate
              </Link>
              <Link
                to="/auth/login"
                className="nav-btn flex items-center justify-center px-4 py-2 bg-blue-800 text-white rounded-lg font-medium hover:bg-blue-900"
                onClick={() => setMenuOpen(false)}
              >
                Ingresar
              </Link>
            </>
          </div>
        )}
      </header>
    </>
  );
}
