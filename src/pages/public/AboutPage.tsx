import { Target, Eye, Users, Award, Shield, Heart } from 'lucide-react';

export default function AboutPage() {
  const team = [
    { name: 'Rajesh Kumar', role: 'CEO & Founder', image: '', bio: 'Former VP of HR at TechCorp with 15+ years of experience in workforce management.' },
    { name: 'Priya Sharma', role: 'CTO', image: '', bio: 'Engineering leader who previously built HR systems at Fortune 500 companies.' },
    { name: 'Amit Patel', role: 'Head of Product', image: '', bio: 'Product visionary with a passion for creating intuitive enterprise software.' },
    { name: 'Sarah Chen', role: 'VP of Customer Success', image: '', bio: 'Customer-first leader ensuring every client achieves their HR goals.' },
  ];

  const milestones = [
    { year: '2020', title: 'Company Founded', description: 'DayFlow was born with a vision to simplify HR for modern businesses.' },
    { year: '2021', title: 'First 100 Customers', description: 'Reached our first major milestone with customers across India.' },
    { year: '2022', title: 'Series A Funding', description: 'Raised $10M to expand our product and team.' },
    { year: '2023', title: 'Global Expansion', description: 'Expanded to serve customers in 15+ countries.' },
    { year: '2024', title: '500+ Companies', description: 'Trusted by over 500 companies managing 10,000+ employees.' },
  ];

  const values = [
    { icon: Shield, title: 'Trust & Security', description: 'We protect your data with enterprise-grade security.' },
    { icon: Heart, title: 'Customer Obsession', description: 'Your success is our success. We go above and beyond.' },
    { icon: Award, title: 'Excellence', description: 'We strive for excellence in everything we build.' },
    { icon: Users, title: 'Collaboration', description: 'We believe great things happen when we work together.' },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-container">
          <h1>About DayFlow</h1>
          <p>We're on a mission to transform how companies manage their most valuable asset—their people.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="section-container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">
                <Target size={32} />
              </div>
              <h2>Our Mission</h2>
              <p>To empower businesses with intelligent HR tools that save time, reduce complexity, and help organizations focus on what matters most—their people.</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">
                <Eye size={32} />
              </div>
              <h2>Our Vision</h2>
              <p>To become the world's most trusted HR platform, enabling every organization—from startups to enterprises—to build thriving workplaces.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Leadership Team</h2>
            <p>Meet the people driving DayFlow's vision and innovation.</p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <p>From a small startup to a trusted HR platform serving companies worldwide.</p>
          </div>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-content">
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do at DayFlow.</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <value.icon size={28} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .about-hero {
          background: linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%);
          padding: var(--spacing-20) 0;
          text-align: center;
        }

        .hero-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
        }

        .about-hero h1 {
          font-size: var(--font-size-4xl);
          color: white;
          margin-bottom: var(--spacing-4);
        }

        .about-hero p {
          font-size: var(--font-size-xl);
          color: var(--primary-100);
        }

        .section-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 var(--spacing-6);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-12);
        }

        .section-header h2 {
          font-size: var(--font-size-3xl);
          margin-bottom: var(--spacing-4);
        }

        .section-header p {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
        }

        /* Mission Section */
        .mission-section {
          padding: var(--spacing-20) 0;
          background: white;
        }

        .mission-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-8);
        }

        .mission-card {
          padding: var(--spacing-8);
          border-radius: var(--radius-xl);
          border: 1px solid var(--gray-200);
          text-align: center;
        }

        .mission-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-50);
          color: var(--primary-600);
          border-radius: var(--radius-xl);
          margin: 0 auto var(--spacing-4);
        }

        .mission-card h2 {
          font-size: var(--font-size-xl);
          margin-bottom: var(--spacing-3);
        }

        .mission-card p {
          color: var(--gray-600);
          line-height: 1.7;
        }

        /* Team Section */
        .team-section {
          padding: var(--spacing-20) 0;
          background: var(--gray-50);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-6);
        }

        .team-card {
          background: white;
          padding: var(--spacing-6);
          border-radius: var(--radius-xl);
          text-align: center;
          box-shadow: var(--shadow-sm);
        }

        .team-avatar {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--primary-500), var(--primary-700));
          color: white;
          font-size: var(--font-size-xl);
          font-weight: 600;
          border-radius: 50%;
          margin: 0 auto var(--spacing-4);
        }

        .team-card h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-1);
        }

        .team-role {
          display: block;
          font-size: var(--font-size-sm);
          color: var(--primary-600);
          margin-bottom: var(--spacing-3);
        }

        .team-card p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          line-height: 1.6;
        }

        /* Timeline Section */
        .timeline-section {
          padding: var(--spacing-20) 0;
          background: white;
        }

        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background: var(--gray-200);
        }

        .timeline-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-8);
          margin-bottom: var(--spacing-8);
        }

        .timeline-item:nth-child(even) {
          flex-direction: row-reverse;
        }

        .timeline-year {
          flex: 1;
          text-align: right;
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--primary-600);
        }

        .timeline-item:nth-child(even) .timeline-year {
          text-align: left;
        }

        .timeline-content {
          flex: 1;
          background: var(--gray-50);
          padding: var(--spacing-6);
          border-radius: var(--radius-xl);
        }

        .timeline-content h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-2);
        }

        .timeline-content p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
        }

        /* Values Section */
        .values-section {
          padding: var(--spacing-20) 0;
          background: var(--gray-50);
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-6);
        }

        .value-card {
          background: white;
          padding: var(--spacing-6);
          border-radius: var(--radius-xl);
          text-align: center;
          box-shadow: var(--shadow-sm);
        }

        .value-icon {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-50);
          color: var(--primary-600);
          border-radius: var(--radius-lg);
          margin: 0 auto var(--spacing-4);
        }

        .value-card h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-2);
        }

        .value-card p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
        }

        @media (max-width: 1024px) {
          .team-grid,
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .mission-grid,
          .team-grid,
          .values-grid {
            grid-template-columns: 1fr;
          }

          .timeline-item {
            flex-direction: column;
            text-align: center;
          }

          .timeline-item:nth-child(even) {
            flex-direction: column;
          }

          .timeline-year {
            text-align: center;
          }

          .timeline-item:nth-child(even) .timeline-year {
            text-align: center;
          }

          .timeline::before {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
