import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function PublicHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="public-header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">DayFlow</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="auth-buttons">
          <Link to="/signin" className="btn btn-ghost">Sign In</Link>
          <Link to="/signup" className="btn btn-primary">Sign Up</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="nav-mobile">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="mobile-auth">
            <Link to="/signin" className="btn btn-secondary w-full" onClick={() => setIsMobileMenuOpen(false)}>
              Sign In
            </Link>
            <Link to="/signup" className="btn btn-primary w-full" onClick={() => setIsMobileMenuOpen(false)}>
              Sign Up
            </Link>
          </div>
        </nav>
      )}

      <style>{`
        .public-header {
          position: sticky;
          top: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--gray-200);
          z-index: var(--z-sticky);
        }

        .header-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--gray-900);
        }

        .logo-icon {
          font-size: var(--font-size-2xl);
        }

        .logo-text {
          background: linear-gradient(135deg, var(--primary-600), var(--primary-400));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-desktop {
          display: flex;
          align-items: center;
          gap: var(--spacing-8);
        }

        .nav-link {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--gray-600);
          transition: color var(--transition-fast);
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--primary-600);
        }

        .auth-buttons {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
        }

        .mobile-menu-btn {
          display: none;
          padding: var(--spacing-2);
          border: none;
          background: none;
          color: var(--gray-700);
          border-radius: var(--radius-md);
        }

        .mobile-menu-btn:hover {
          background: var(--gray-100);
        }

        .nav-mobile {
          display: none;
          padding: var(--spacing-4) var(--spacing-6);
          border-top: 1px solid var(--gray-200);
        }

        .nav-mobile .nav-link {
          display: block;
          padding: var(--spacing-3) 0;
          border-bottom: 1px solid var(--gray-100);
        }

        .mobile-auth {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-2);
          margin-top: var(--spacing-4);
          padding-top: var(--spacing-4);
          border-top: 1px solid var(--gray-200);
        }

        @media (max-width: 768px) {
          .nav-desktop,
          .auth-buttons {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .nav-mobile {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}
