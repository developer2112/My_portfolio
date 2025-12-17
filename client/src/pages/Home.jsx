import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import profileImg from '../assets/hero-bg.jpg';

const fullText = 'Crafting Modern Digital Experiences';

const Home = () => {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);

  // SLOW & SMOOTH TYPING EFFECT
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 140); // slower typing (eye-friendly)

      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <main
      className="min-vh-100 d-flex align-items-center text-light"
      style={{
        background: '#020617', // solid calm background
      }}
    >
      <div className="container py-5">

        {/* HERO */}
        <section className="row align-items-center gy-5">

          {/* LEFT */}
          <div className="col-lg-6 animate fade-up delay-1">

            <span className="badge bg-secondary bg-opacity-25 text-info mb-3 px-3 py-2">
              Full-Stack Developer
            </span>

            <h1 className="display-4 fw-bold mt-3">
              {text}
              <span className="typing-cursor">|</span>
            </h1>

            <p className="fs-5 mt-4 mb-4 text-secondary animate fade-up delay-2">
              I design and develop high-performance web applications with
              clean architecture, modern UI, and scalable backend systems.
            </p>

            {/* TECH STACK */}
            <div className="d-flex flex-wrap gap-2 mb-4 animate fade-up delay-3">
              {['React', 'Node.js', 'Spring Boot', 'MySQL', 'Bootstrap'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-2 rounded-pill border border-secondary text-light small"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* CTA */}
            <div className="d-flex gap-3 animate fade-up delay-4">
              <Link
                to="/portfolio"
                className="btn btn-info btn-lg rounded-pill px-4"
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline-info btn-lg rounded-pill px-4"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-6 text-center animate fade-up delay-5">
            <div className="p-4 rounded-4 border border-secondary">

              <img
                src={profileImg}
                alt="Profile"
                className="rounded-circle mb-4"
                style={{
                  width: 180,
                  height: 180,
                  objectFit: 'cover',
                }}
              />

              <div className="row text-center">
                {[
                  { label: 'Years Experience', value: '2+' },
                  { label: 'Projects Completed', value: '15+' },
                  { label: 'Happy Clients', value: '10+' },
                ].map((stat) => (
                  <div key={stat.label} className="col-4">
                    <h4 className="fw-bold text-info">
                      {stat.value}
                    </h4>
                    <p className="small text-secondary">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </section>

        {/* ABOUT */}
        <section className="row mt-5 pt-4 animate fade-up delay-6">
          <div className="col-lg-8">
            <h2 className="fw-bold mb-3">About Me</h2>
            <p className="fs-5 text-secondary">
              I focus on building clean, maintainable and user-friendly
              applications with a professional design approach.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
};

export default Home;
