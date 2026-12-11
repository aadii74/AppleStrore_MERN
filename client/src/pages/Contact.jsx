import { useEffect, useState } from 'react';
import api from '../api';
import TopBar from '../components/TopBar';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/contact.css';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
};

export default function Contact() {
  usePageTitle('Contact Us - Apple Store');
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!submitted) return undefined;
    const timer = setTimeout(() => {
      setSubmitted(false);
      setForm(emptyForm);
    }, 5000);
    return () => clearTimeout(timer);
  }, [submitted]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/contact', form);
      setSubmitted(true);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to send your message right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <TopBar />
      <SiteHeader active="contact" />

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Have questions about our products or services? We're here to help! Reach out to us
            using the information below or fill out the contact form.
          </p>

          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <div className="info-content">
              <h3>Our Location</h3>
              <p>Apple Store India, Urdubazar , Markeenganj Ghazipur, 233001</p>
            </div>
          </div>

          <div className="info-item">
            <i className="fas fa-phone-alt"></i>
            <div className="info-content">
              <h3>Phone Number</h3>
              <p>+91 8858750666</p>
              <p>1800 123 4567 (Toll Free)</p>
            </div>
          </div>

          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <div className="info-content">
              <h3>Email Address</h3>
              <p>aadi@gmail.com</p>
              <p>sales@applestoreindia.com</p>
            </div>
          </div>

          <div className="info-item">
            <i className="fas fa-clock"></i>
            <div className="info-content">
              <h3>Working Hours</h3>
              <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
              <p>Saturday - Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>
          {submitted ? (
            <div className="success-message show">
              Thank you! Your message has been sent successfully. We'll get back to you soon.
            </div>
          ) : (
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  required
                ></textarea>
              </div>

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.43032464228!2d83.59453827416877!3d25.5906131156558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39920157230ee96f%3A0x5ae46f7cc5a5bd08!2sBaba%20Medical!5e0!3m2!1sen!2sin!4v1746512887689!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Apple Store location"
          ></iframe>
        </div>
      </div>

      <SiteFooter />
    </>
  );
}
