import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Facebook, Instagram, Mail } from 'lucide-react';

export default function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="public-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-section">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span className="logo-text">DayFlow</span>
            </Link>
            <p className="footer-desc">
              Transform your HR operations with our intelligent workforce management platform.
            </p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Company Links */}
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>

          {/* Product Links */}
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><Link to="/services">Features</Link></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Security</a></li>
              <li><a href="#">Updates</a></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">API Reference</a></li>
              <li><a href="#">Community</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section newsletter-section">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for the latest updates.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <div className="newsletter-input-wrapper">
                <Mail size={18} className="newsletter-icon" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                />
              </div>
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
          <p className="copyright">
            © {currentYear} DayFlow Technologies. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .public-footer {
          background: var(--gray-900);
          color: var(--gray-300);
          padding: var(--spacing-16) 0 var(--spacing-8);
        }

        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 2fr;
          gap: var(--spacing-8);
          margin-bottom: var(--spacing-12);
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: white;
          margin-bottom: var(--spacing-4);
        }

        .footer-logo .logo-icon {
          font-size: var(--font-size-2xl);
        }

        .footer-desc {
          font-size: var(--font-size-sm);
          line-height: 1.6;
          margin-bottom: var(--spacing-6);
        }

        .social-links {
          display: flex;
          gap: var(--spacing-4);
        }

        .social-links a {
          color: var(--gray-400);
          transition: color var(--transition-fast);
        }

        .social-links a:hover {
          color: white;
        }

        .footer-section h4 {
          color: white;
          font-size: var(--font-size-sm);
          font-weight: 600;
          margin-bottom: var(--spacing-4);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .footer-section ul {
          list-style: none;
        }

        .footer-section ul li {
          margin-bottom: var(--spacing-3);
        }

        .footer-section ul a {
          color: var(--gray-400);
          font-size: var(--font-size-sm);
          transition: color var(--transition-fast);
        }

        .footer-section ul a:hover {
          color: white;
        }

        .newsletter-section p {
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-4);
        }

        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-3);
        }

        .newsletter-input-wrapper {
          position: relative;
        }

        .newsletter-icon {
          position: absolute;
          left: var(--spacing-3);
          top: 50%;
          transform: translateY(-50%);
          color: var(--gray-400);
        }

        .newsletter-input {
          width: 100%;
          padding: var(--spacing-3) var(--spacing-3) var(--spacing-3) var(--spacing-10);
          background: var(--gray-800);
          border: 1px solid var(--gray-700);
          border-radius: var(--radius-lg);
          color: white;
          font-size: var(--font-size-sm);
        }

        .newsletter-input::placeholder {
          color: var(--gray-500);
        }

        .newsletter-input:focus {
          outline: none;
          border-color: var(--primary-500);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--spacing-8);
          border-top: 1px solid var(--gray-800);
        }

        .footer-legal {
          display: flex;
          gap: var(--spacing-6);
        }

        .footer-legal a {
          color: var(--gray-500);
          font-size: var(--font-size-sm);
          transition: color var(--transition-fast);
        }

        .footer-legal a:hover {
          color: var(--gray-300);
        }

        .copyright {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .newsletter-section {
            grid-column: span 2;
          }
        }

        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }

          .newsletter-section {
            grid-column: span 1;
          }

          .footer-bottom {
            flex-direction: column;
            gap: var(--spacing-4);
            text-align: center;
          }

          .footer-legal {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
}
