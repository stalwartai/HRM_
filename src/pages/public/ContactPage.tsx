import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="hero-container">
          <h1>Contact Us</h1>
          <p>Have questions? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>Reach out to us for any inquiries about our HR solutions.</p>
            
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon"><MapPin size={20} /></div>
                <div>
                  <h4>Office Address</h4>
                  <p>123 Tech Park, Tower A<br />Andheri East, Mumbai 400069</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon"><Phone size={20} /></div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 22 1234 5678</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon"><Mail size={20} /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@dayflow.com</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon"><Clock size={20} /></div>
                <div>
                  <h4>Business Hours</h4>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="social-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#"><Linkedin size={20} /></a>
                <a href="#"><Twitter size={20} /></a>
                <a href="#"><Facebook size={20} /></a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send us a Message</h2>
              {submitted && <div className="success-msg">Message sent successfully!</div>}
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input type="text" className="form-input" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        .contact-hero{background:linear-gradient(135deg,var(--primary-600),var(--primary-800));padding:var(--spacing-20) 0;text-align:center}
        .hero-container{max-width:800px;margin:0 auto;padding:0 var(--spacing-6)}
        .contact-hero h1{font-size:var(--font-size-4xl);color:white;margin-bottom:var(--spacing-4)}
        .contact-hero p{font-size:var(--font-size-xl);color:var(--primary-100)}
        .contact-section{padding:var(--spacing-16) 0}
        .contact-container{max-width:1100px;margin:0 auto;padding:0 var(--spacing-6);display:grid;grid-template-columns:1fr 1.2fr;gap:var(--spacing-12)}
        .contact-info h2{font-size:var(--font-size-2xl);margin-bottom:var(--spacing-2)}
        .contact-info > p{color:var(--gray-600);margin-bottom:var(--spacing-8)}
        .info-cards{display:flex;flex-direction:column;gap:var(--spacing-4)}
        .info-card{display:flex;gap:var(--spacing-4);padding:var(--spacing-4);background:var(--gray-50);border-radius:var(--radius-lg)}
        .info-icon{width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:var(--primary-100);color:var(--primary-600);border-radius:var(--radius-md);flex-shrink:0}
        .info-card h4{font-size:var(--font-size-sm);margin-bottom:var(--spacing-1)}
        .info-card p{font-size:var(--font-size-sm);color:var(--gray-600);line-height:1.5}
        .social-section{margin-top:var(--spacing-8)}
        .social-section h4{font-size:var(--font-size-sm);margin-bottom:var(--spacing-3)}
        .social-links{display:flex;gap:var(--spacing-3)}
        .social-links a{width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:var(--gray-100);color:var(--gray-600);border-radius:var(--radius-lg);transition:all var(--transition-fast)}
        .social-links a:hover{background:var(--primary-600);color:white}
        .contact-form-wrapper{background:white;border:1px solid var(--gray-200);border-radius:var(--radius-xl);padding:var(--spacing-8)}
        .contact-form h2{font-size:var(--font-size-xl);margin-bottom:var(--spacing-6)}
        .success-msg{padding:var(--spacing-3);background:var(--success-50);color:var(--success-700);border-radius:var(--radius-lg);margin-bottom:var(--spacing-4);font-size:var(--font-size-sm)}
        @media(max-width:768px){.contact-container{grid-template-columns:1fr}}
      `}</style>
    </div>
  );
}
