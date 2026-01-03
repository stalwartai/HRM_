import { Link } from 'react-router-dom';
import { 
  Users, 
  Clock, 
  DollarSign, 
  Calendar, 
  Shield, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  Star
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Users,
      title: 'Complete Employee Management',
      description: 'Centralized employee database with comprehensive profiles, documents, and organizational hierarchy.',
    },
    {
      icon: Clock,
      title: 'Smart Attendance Tracking',
      description: 'Real-time attendance monitoring with check-in/check-out, late tracking, and detailed reports.',
    },
    {
      icon: Calendar,
      title: 'Leave Management System',
      description: 'Streamlined leave applications, approvals, and balance tracking with policy enforcement.',
    },
    {
      icon: DollarSign,
      title: 'Automated Payroll Processing',
      description: 'Accurate salary calculations, tax compliance, and seamless payment processing.',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Employees Managed' },
    { value: '500+', label: 'Companies Trust Us' },
    { value: '99.9%', label: 'Uptime Guaranteed' },
    { value: '24/7', label: 'Support Available' },
  ];

  const testimonials = [
    {
      quote: "DayFlow transformed how we manage our workforce. The automation saves us countless hours every month.",
      author: "Sarah Johnson",
      role: "HR Director, TechCorp",
      rating: 5,
    },
    {
      quote: "The leave management system is incredibly intuitive. Our employees love the self-service portal.",
      author: "Michael Chen",
      role: "CEO, StartupXYZ",
      rating: 5,
    },
    {
      quote: "Best investment we made for our HR operations. The payroll automation is flawless.",
      author: "Priya Sharma",
      role: "CFO, InnovateTech",
      rating: 5,
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Zap size={14} />
              <span>Trusted by 500+ companies worldwide</span>
            </div>
            <h1>Transform Your HR Operations with Intelligent Workforce Management</h1>
            <p className="hero-subtitle">
              Streamline employee management, automate payroll, track attendance, and manage leaves—all in one powerful platform designed for modern businesses.
            </p>
            <div className="hero-buttons">
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Request Demo
              </Link>
            </div>
            <div className="hero-trust">
              <span className="trust-label">Trusted by teams at</span>
              <div className="trust-logos">
                <span>TechCorp</span>
                <span>InnovateTech</span>
                <span>GlobalFirm</span>
                <span>StartupXYZ</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span></span><span></span><span></span>
                </div>
                <span className="preview-title">HR Dashboard</span>
              </div>
              <div className="preview-content">
                <div className="preview-stat">
                  <span className="stat-value">156</span>
                  <span className="stat-label">Employees</span>
                </div>
                <div className="preview-stat green">
                  <span className="stat-value">142</span>
                  <span className="stat-label">Present Today</span>
                </div>
                <div className="preview-stat orange">
                  <span className="stat-value">8</span>
                  <span className="stat-label">On Leave</span>
                </div>
                <div className="preview-stat blue">
                  <span className="stat-value">5</span>
                  <span className="stat-label">Pending Requests</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Features</span>
            <h2>Everything You Need to Manage Your Workforce</h2>
            <p>Comprehensive HR tools designed to save time, reduce errors, and improve employee experience.</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <feature.icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-container">
          <div className="benefits-grid">
            <div className="benefits-content">
              <span className="section-badge">Why DayFlow?</span>
              <h2>Built for Modern HR Teams</h2>
              <p className="benefits-desc">
                Our platform combines powerful features with an intuitive interface, making HR management effortless for teams of all sizes.
              </p>
              <ul className="benefits-list">
                <li>
                  <CheckCircle size={20} className="check-icon" />
                  <span>Role-based access control for security</span>
                </li>
                <li>
                  <CheckCircle size={20} className="check-icon" />
                  <span>Automated compliance and reporting</span>
                </li>
                <li>
                  <CheckCircle size={20} className="check-icon" />
                  <span>Employee self-service portal</span>
                </li>
                <li>
                  <CheckCircle size={20} className="check-icon" />
                  <span>Real-time analytics and insights</span>
                </li>
                <li>
                  <CheckCircle size={20} className="check-icon" />
                  <span>Seamless integrations with existing tools</span>
                </li>
              </ul>
              <Link to="/services" className="btn btn-primary">
                Explore All Features
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="benefits-visual">
              <div className="benefit-card">
                <Shield size={32} className="benefit-icon" />
                <h4>Enterprise Security</h4>
                <p>Bank-grade encryption and SOC 2 compliance</p>
              </div>
              <div className="benefit-card">
                <Zap size={32} className="benefit-icon" />
                <h4>Lightning Fast</h4>
                <p>Optimized for speed and reliability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2>Loved by HR Teams Everywhere</h2>
            <p>See what our customers have to say about their experience with DayFlow.</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.author.charAt(0)}</div>
                  <div className="author-info">
                    <span className="author-name">{testimonial.author}</span>
                    <span className="author-role">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Transform Your HR Operations?</h2>
          <p>Join thousands of companies already using DayFlow to streamline their workforce management.</p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn btn-primary btn-lg">
              Start Free Trial
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .home-page {
          overflow-x: hidden;
        }

        /* Hero Section */
        .hero {
          background: linear-gradient(135deg, var(--gray-50) 0%, white 100%);
          padding: var(--spacing-20) 0 var(--spacing-16);
        }

        .hero-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-12);
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-2);
          padding: var(--spacing-1) var(--spacing-3);
          background: var(--primary-50);
          color: var(--primary-700);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 500;
          margin-bottom: var(--spacing-6);
        }

        .hero h1 {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: var(--spacing-6);
          background: linear-gradient(135deg, var(--gray-900) 0%, var(--gray-700) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
          margin-bottom: var(--spacing-8);
          line-height: 1.7;
        }

        .hero-buttons {
          display: flex;
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-10);
        }

        .hero-trust {
          padding-top: var(--spacing-8);
          border-top: 1px solid var(--gray-200);
        }

        .trust-label {
          display: block;
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          margin-bottom: var(--spacing-3);
        }

        .trust-logos {
          display: flex;
          gap: var(--spacing-6);
        }

        .trust-logos span {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--gray-400);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
        }

        .dashboard-preview {
          background: white;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          width: 100%;
          max-width: 450px;
          overflow: hidden;
          border: 1px solid var(--gray-200);
        }

        .preview-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
          padding: var(--spacing-3) var(--spacing-4);
          background: var(--gray-100);
          border-bottom: 1px solid var(--gray-200);
        }

        .preview-dots {
          display: flex;
          gap: 6px;
        }

        .preview-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--gray-300);
        }

        .preview-dots span:first-child { background: #ff5f57; }
        .preview-dots span:nth-child(2) { background: #febc2e; }
        .preview-dots span:last-child { background: #28c840; }

        .preview-title {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--gray-600);
        }

        .preview-content {
          padding: var(--spacing-6);
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-4);
        }

        .preview-stat {
          background: var(--gray-50);
          padding: var(--spacing-4);
          border-radius: var(--radius-lg);
          text-align: center;
        }

        .preview-stat .stat-value {
          display: block;
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--gray-900);
        }

        .preview-stat .stat-label {
          font-size: var(--font-size-xs);
          color: var(--gray-500);
        }

        .preview-stat.green { background: var(--success-50); }
        .preview-stat.green .stat-value { color: var(--success-600); }

        .preview-stat.orange { background: var(--warning-50); }
        .preview-stat.orange .stat-value { color: var(--warning-600); }

        .preview-stat.blue { background: var(--info-50); }
        .preview-stat.blue .stat-value { color: var(--info-600); }

        /* Stats Section */
        .stats-section {
          background: var(--primary-600);
          padding: var(--spacing-12) 0;
        }

        .stats-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-8);
        }

        .stats-section .stat-card {
          text-align: center;
        }

        .stats-section .stat-value {
          display: block;
          font-size: var(--font-size-4xl);
          font-weight: 700;
          color: white;
        }

        .stats-section .stat-label {
          font-size: var(--font-size-sm);
          color: var(--primary-200);
        }

        /* Section Common Styles */
        .section-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-12);
        }

        .section-badge {
          display: inline-block;
          padding: var(--spacing-1) var(--spacing-3);
          background: var(--primary-50);
          color: var(--primary-700);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 500;
          margin-bottom: var(--spacing-4);
        }

        .section-header h2 {
          font-size: var(--font-size-3xl);
          margin-bottom: var(--spacing-4);
        }

        .section-header p {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Features Section */
        .features-section {
          padding: var(--spacing-20) 0;
          background: white;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-6);
        }

        .feature-card {
          padding: var(--spacing-6);
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-200);
          transition: all var(--transition-normal);
        }

        .feature-card:hover {
          border-color: var(--primary-200);
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }

        .feature-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-50);
          color: var(--primary-600);
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-4);
        }

        .feature-card h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-2);
        }

        .feature-card p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          line-height: 1.6;
        }

        /* Benefits Section */
        .benefits-section {
          padding: var(--spacing-20) 0;
          background: var(--gray-50);
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-12);
          align-items: center;
        }

        .benefits-desc {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
          margin-bottom: var(--spacing-6);
        }

        .benefits-list {
          list-style: none;
          margin-bottom: var(--spacing-8);
        }

        .benefits-list li {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
          margin-bottom: var(--spacing-3);
          font-size: var(--font-size-base);
        }

        .check-icon {
          color: var(--success-500);
          flex-shrink: 0;
        }

        .benefits-visual {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-6);
        }

        .benefit-card {
          background: white;
          padding: var(--spacing-6);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
        }

        .benefit-icon {
          color: var(--primary-600);
          margin-bottom: var(--spacing-3);
        }

        .benefit-card h4 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-2);
        }

        .benefit-card p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
        }

        /* Testimonials Section */
        .testimonials-section {
          padding: var(--spacing-20) 0;
          background: white;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-6);
        }

        .testimonial-card {
          padding: var(--spacing-6);
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-200);
        }

        .testimonial-rating {
          display: flex;
          gap: var(--spacing-1);
          color: var(--warning-500);
          margin-bottom: var(--spacing-4);
        }

        .testimonial-quote {
          font-size: var(--font-size-base);
          color: var(--gray-700);
          line-height: 1.7;
          margin-bottom: var(--spacing-6);
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
        }

        .author-avatar {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-100);
          color: var(--primary-700);
          border-radius: 50%;
          font-weight: 600;
        }

        .author-info {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-weight: 600;
          font-size: var(--font-size-sm);
        }

        .author-role {
          font-size: var(--font-size-xs);
          color: var(--gray-500);
        }

        /* CTA Section */
        .cta-section {
          padding: var(--spacing-20) 0;
          background: linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%);
        }

        .cta-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
          text-align: center;
        }

        .cta-section h2 {
          font-size: var(--font-size-3xl);
          color: white;
          margin-bottom: var(--spacing-4);
        }

        .cta-section p {
          font-size: var(--font-size-lg);
          color: var(--primary-100);
          margin-bottom: var(--spacing-8);
        }

        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: var(--spacing-4);
        }

        .cta-section .btn-primary {
          background: white;
          color: var(--primary-700);
        }

        .cta-section .btn-primary:hover {
          background: var(--gray-100);
        }

        .cta-section .btn-outline {
          color: white;
          border-color: white;
        }

        .cta-section .btn-outline:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero h1 {
            font-size: 2.5rem;
          }

          .hero-buttons {
            justify-content: center;
          }

          .trust-logos {
            justify-content: center;
          }

          .hero-visual {
            order: -1;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .benefits-grid {
            grid-template-columns: 1fr;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .hero h1 {
            font-size: 2rem;
          }

          .stats-container {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .cta-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
