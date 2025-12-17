import React, { useState } from 'react';

const Portfolio = () => {
  const [form, setForm] = useState({
    title: '',
    tech: '',
    description: '',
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
      const response = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Server error');
      }

      setStatus('✅ Project saved successfully');
      setForm({ title: '', tech: '', description: '' });
    } catch (error) {
      console.error(error);
      setStatus('❌ Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: 'linear-gradient(120deg, #e0eafc, #cfdef3)',
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4 p-md-5">

                <h2 className="text-center fw-bold mb-2">
                  Portfolio Projects
                </h2>
                <p className="text-center text-muted mb-4">
                  Add your project details
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      placeholder="Title"
                      value={form.title}
                      onChange={handleChange}
                      required
                    />
                    <label>Project Title</label>
                  </div>

                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="tech"
                      placeholder="Tech"
                      value={form.tech}
                      onChange={handleChange}
                      required
                    />
                    <label>Technologies Used</label>
                  </div>

                  <div className="form-floating mb-4">
                    <textarea
                      className="form-control"
                      name="description"
                      placeholder="Description"
                      style={{ height: '120px' }}
                      value={form.description}
                      onChange={handleChange}
                      required
                    />
                    <label>Project Description</label>
                  </div>

                  <div className="d-grid">
                    <button
                      className="btn btn-primary btn-lg rounded-pill"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Project'}
                    </button>
                  </div>

                  {status && (
                    <div className="alert alert-info text-center mt-3">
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

export default Portfolio;
