import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Clock, ArrowRight, Heart, Coffee, BookOpen, Trophy } from 'lucide-react';
import { seedData } from '../../data/seedData';

export default function CareersPage() {
  const jobs = seedData.jobPostings.filter(j => j.isActive);
  const benefits = [
    { icon: Heart, title: 'Health Insurance', desc: 'Comprehensive health coverage for you and family' },
    { icon: Coffee, title: 'Work-Life Balance', desc: 'Flexible hours and remote work options' },
    { icon: BookOpen, title: 'Learning Budget', desc: 'Annual allowance for courses and conferences' },
    { icon: Trophy, title: 'Growth Opportunities', desc: 'Clear career paths and mentorship programs' },
  ];

  return (
    <div className="careers-page">
      <section className="careers-hero">
        <div className="hero-container">
          <h1>Join Our Team</h1>
          <p>Build the future of HR technology with us. We're always looking for talented people.</p>
        </div>
      </section>

      <section className="culture-section">
        <div className="section-container">
          <h2>Life at DayFlow</h2>
          <p className="section-desc">We believe great work happens when people are happy, challenged, and supported.</p>
          <div className="benefits-grid">
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card">
                <div className="benefit-icon"><b.icon size={24} /></div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jobs-section">
        <div className="section-container">
          <h2>Open Positions</h2>
          <p className="section-desc">Find your next opportunity and grow with us.</p>
          <div className="jobs-grid">
            {jobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3>{job.title}</h3>
                  <span className="job-type">{job.type === 'FullTime' ? 'Full-time' : job.type}</span>
                </div>
                <div className="job-meta">
                  <span><Briefcase size={16} />{job.department}</span>
                  <span><MapPin size={16} />{job.location}</span>
                  <span><Clock size={16} />{job.experience}</span>
                </div>
                <p className="job-desc">{job.description}</p>
                <Link to="/contact" className="btn btn-outline">
                  Apply Now <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .careers-hero{background:linear-gradient(135deg,var(--primary-600),var(--primary-800));padding:var(--spacing-20) 0;text-align:center}
        .hero-container{max-width:800px;margin:0 auto;padding:0 var(--spacing-6)}
        .careers-hero h1{font-size:var(--font-size-4xl);color:white;margin-bottom:var(--spacing-4)}
        .careers-hero p{font-size:var(--font-size-xl);color:var(--primary-100)}
        .section-container{max-width:1280px;margin:0 auto;padding:0 var(--spacing-6)}
        .culture-section,.jobs-section{padding:var(--spacing-16) 0}
        .culture-section{background:var(--gray-50)}
        .section-container h2{font-size:var(--font-size-2xl);text-align:center;margin-bottom:var(--spacing-2)}
        .section-desc{text-align:center;color:var(--gray-600);margin-bottom:var(--spacing-10)}
        .benefits-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--spacing-6)}
        .benefit-card{background:white;padding:var(--spacing-6);border-radius:var(--radius-xl);text-align:center;box-shadow:var(--shadow-sm)}
        .benefit-icon{width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:var(--primary-50);color:var(--primary-600);border-radius:var(--radius-lg);margin:0 auto var(--spacing-3)}
        .benefit-card h4{font-size:var(--font-size-base);margin-bottom:var(--spacing-2)}
        .benefit-card p{font-size:var(--font-size-sm);color:var(--gray-600)}
        .jobs-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--spacing-6)}
        .job-card{background:white;border:1px solid var(--gray-200);border-radius:var(--radius-xl);padding:var(--spacing-6)}
        .job-header{display:flex;justify-content:space-between;align-items:start;margin-bottom:var(--spacing-3)}
        .job-header h3{font-size:var(--font-size-lg)}
        .job-type{padding:var(--spacing-1) var(--spacing-2);background:var(--primary-50);color:var(--primary-700);border-radius:var(--radius-md);font-size:var(--font-size-xs);font-weight:500}
        .job-meta{display:flex;gap:var(--spacing-4);margin-bottom:var(--spacing-4)}
        .job-meta span{display:flex;align-items:center;gap:var(--spacing-1);font-size:var(--font-size-sm);color:var(--gray-500)}
        .job-desc{font-size:var(--font-size-sm);color:var(--gray-600);margin-bottom:var(--spacing-4);line-height:1.6}
        @media(max-width:768px){.benefits-grid,.jobs-grid{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
