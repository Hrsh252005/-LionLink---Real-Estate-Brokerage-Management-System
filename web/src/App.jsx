// web/src/App.jsx
import { useEffect, useState } from 'react';
import { apiRequest } from './helpers/apiHelper';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Dialog } from './components/Dialog';
import './App.css';

export default function App() {
  const [sections, setSections] = useState([]);
  const [pageError, setPageError] = useState('');
  const [popupOpen, setPopupOpen] = useState(false);

  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    apiRequest('/public/pages')
      .then((res) => setSections(res.sections || []))
      .catch(() => setPageError('Unable to load page content right now.'));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrors({});
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const res = await apiRequest('/public/enquiries', {
        method: 'POST',
        body: form,
      });
      setSuccessMsg(res.message);
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch (err) {
      setFormErrors(err.errors || { general: 'Failed to submit enquiry.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-layout">
      <Header onOpenEnquiry={() => setPopupOpen(true)} />

      {/* Banner */}
      <section className="hero-banner">
        <div className="container hero-grid">
          <div>
            <h1>Find Your Next Property with LionLink</h1>
            <p>Trusted real estate brokerage connecting buyers, sellers, and investors.</p>
            <Button onClick={() => setPopupOpen(true)}>Schedule a Consultation</Button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
            alt="Modern residential building"
            className="hero-image"
          />
        </div>
      </section>

      {/* Dynamic API Content Sections */}
      <main className="container content-area">
        {pageError && <p className="error-text">{pageError}</p>}
        <div className="sections-grid">
          {sections.map((sec) => (
            <article key={sec.id} id={sec.section_key} className="content-card">
              <h2>{sec.title}</h2>
              {sec.subtitle && <h4>{sec.subtitle}</h4>}
              <p>{sec.body}</p>
            </article>
          ))}
        </div>

        {/* Enquiry Form */}
        <section id="enquiry" className="enquiry-section">
          <h2>Send Us an Enquiry</h2>
          {successMsg && <div className="success-banner">{successMsg}</div>}
          <form onSubmit={handleSubmit}>
            <Input label="Name" name="name" value={form.name} onChange={handleChange} error={formErrors.name?.[0]} required />
            <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} error={formErrors.phone?.[0]} required />
            <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={formErrors.email?.[0]} required />
            <Input label="Message" name="message" value={form.message} onChange={handleChange} error={formErrors.message?.[0]} multiline required />
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Sending...' : 'Submit Enquiry'}
            </Button>
          </form>
        </section>
      </main>

      <Footer />

      {/* Pop-up Dialog */}
      <Dialog isOpen={popupOpen} title="Quick Callback Request" onClose={() => setPopupOpen(false)}>
        <p>Fill out the enquiry section below or call our brokerage desk directly.</p>
        <Button onClick={() => setPopupOpen(false)}>Got It</Button>
      </Dialog>
    </div>
  );
}