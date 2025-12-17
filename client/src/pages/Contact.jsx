import React, { useState } from 'react';
import { sendContact } from '../utils/api';

const Contact = () => {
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
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: 'linear-gradient(120deg, #e0eafc, #6b7480ff)',
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="card border-0 shadow rounded-4">
              <div className="card-body p-4 p-md-5">
                <h3 className="text-center fw-bold mb-1">
                  Get in Touch
                </h3>
                <p className="text-center text-muted mb-4">
                  I’d love to hear from you
                </p>

                <form onSubmit={handleSubmit}>
                  {/* Name */}
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="name">Full Name</label>
                  </div>

                  {/* Email */}
                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="email">Email Address</label>
                  </div>

                  {/* Message */}
                  <div className="form-floating mb-4">
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      placeholder="Message"
                      style={{ height: '120px' }}
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="message">Your Message</label>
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
      </div>
    </div>
  );
};

export default Contact;
