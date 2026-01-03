import { Link } from 'react-router-dom';
import { Users, Clock, Calendar, DollarSign, BarChart, UserPlus, CheckCircle, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    { icon: Users, title: 'Core HR Management', description: 'Centralized employee database with comprehensive profiles.', features: ['Complete employee profiles', 'Organizational chart', 'Document management', 'Role-based access', 'Self-service portal'] },
    { icon: Clock, title: 'Time & Attendance', description: 'Real-time attendance tracking with flexible options.', features: ['Web-based check-in/out', 'Biometric integration', 'Shift management', 'Overtime tracking', 'Attendance reports'] },
    { icon: Calendar, title: 'Leave Management', description: 'Streamlined leave applications with approval workflows.', features: ['Multiple leave types', 'Configurable policies', 'Approval workflows', 'Balance tracking', 'Holiday calendar'] },
    { icon: DollarSign, title: 'Payroll Management', description: 'Automated salary calculations with tax compliance.', features: ['Automated calculations', 'Flexible structures', 'Tax deductions', 'Payslip generation', 'Compliance reporting'] },
    { icon: BarChart, title: 'Performance Management', description: 'Goal setting and performance reviews.', features: ['Goal tracking', '360-degree feedback', 'Performance reviews', 'Skill assessments', 'Development planning'] },
    { icon: UserPlus, title: 'Recruitment & Onboarding', description: 'End-to-end hiring and onboarding.', features: ['Job posting', 'Applicant tracking', 'Interview scheduling', 'Offer letters', 'Onboarding automation'] },
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="hero-container">
          <h1>Complete HR Solutions</h1>
          <p>Everything you need to manage your workforce efficiently.</p>
        </div>
      </section>
      <section className="services-section">
        <div className="section-container">
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div className="service-icon"><s.icon size={28} /></div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul>{s.features.map((f, j) => <li key={j}><CheckCircle size={16} />{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Get Started?</h2>
          <p>Transform your HR operations today.</p>
          <Link to="/signup" className="btn btn-primary btn-lg">Start Free Trial <ArrowRight size={18} /></Link>
        </div>
      </section>
      <style>{`
        .services-hero{background:linear-gradient(135deg,var(--primary-600),var(--primary-800));padding:var(--spacing-20) 0;text-align:center}
        .hero-container{max-width:800px;margin:0 auto;padding:0 var(--spacing-6)}
        .services-hero h1{font-size:var(--font-size-4xl);color:white;margin-bottom:var(--spacing-4)}
        .services-hero p{font-size:var(--font-size-xl);color:var(--primary-100)}
        .section-container{max-width:1280px;margin:0 auto;padding:0 var(--spacing-6)}
        .services-section{padding:var(--spacing-16) 0}
        .services-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--spacing-6)}
        .service-card{background:white;border:1px solid var(--gray-200);border-radius:var(--radius-xl);padding:var(--spacing-6);transition:all var(--transition-normal)}
        .service-card:hover{box-shadow:var(--shadow-lg);transform:translateY(-4px)}
        .service-icon{width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:var(--primary-50);color:var(--primary-600);border-radius:var(--radius-lg);margin-bottom:var(--spacing-4)}
        .service-card h3{font-size:var(--font-size-lg);margin-bottom:var(--spacing-2)}
        .service-card p{color:var(--gray-600);font-size:var(--font-size-sm);margin-bottom:var(--spacing-4)}
        .service-card ul{list-style:none}
        .service-card li{display:flex;align-items:center;gap:var(--spacing-2);font-size:var(--font-size-sm);color:var(--gray-700);margin-bottom:var(--spacing-2)}
        .service-card li svg{color:var(--success-500)}
        .cta-section{padding:var(--spacing-16) 0;background:var(--gray-900);text-align:center}
        .cta-container{max-width:600px;margin:0 auto}
        .cta-section h2{font-size:var(--font-size-2xl);color:white;margin-bottom:var(--spacing-3)}
        .cta-section p{color:var(--gray-400);margin-bottom:var(--spacing-6)}
        @media(max-width:768px){.services-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
