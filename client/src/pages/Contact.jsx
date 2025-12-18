import React, { useState } from 'react';
import { sendContact } from '../utils/api';
import { useTheme } from '../context/ThemeContext';
import ScrollReveal from '../components/ScrollReveal';

const Contact = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      await sendContact(form);
      setStatus('Message sent successfully!');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('Error sending message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <ScrollReveal>
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div
              className={`card border-0 shadow rounded-4 ${isDark ? "bg-dark text-light border-secondary" : "bg-white text-dark"
                }`}
            >
              <div className="card-body p-4 p-md-5">
                <h3 className="text-center fw-bold mb-1">
                  Get in Touch
                </h3>
                <p className={`text-center mb-4 ${isDark ? "text-secondary" : "text-muted"}`}>
                  I’d love to hear from you
                </p>

                <form onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className={`form-control ${isDark ? "bg-dark text-light border-secondary" : ""}`}
                      id="name"
                      name="name"
                      placeholder="Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <label className={isDark ? "text-secondary" : ""} htmlFor="name">Full Name</label>
                  </div>

                  {/* Email */}
                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      className={`form-control ${isDark ? "bg-dark text-light border-secondary" : ""}`}
                      id="email"
                      name="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                    <label className={isDark ? "text-secondary" : ""} htmlFor="email">Email Address</label>
                  </div>

                  {/* Message */}
                  <div className="form-floating mb-4">
                    <textarea
                      className={`form-control ${isDark ? "bg-dark text-light border-secondary" : ""}`}
                      id="message"
                      name="message"
                      placeholder="Message"
                      style={{ height: '120px' }}
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                    <label className={isDark ? "text-secondary" : ""} htmlFor="message">Your Message</label>
                  </div>

                  {/* Button */}
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg rounded-pill shadow-sm"
                      disabled={loading}
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>

                  {/* Status */}
                  {status && (
                    <div className="alert alert-info text-center mt-3 py-2">
                      {status}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default Contact;
