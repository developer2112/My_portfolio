import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import profileImg from "../assets/hero-bg.jpg";
import { useTheme } from "../context/ThemeContext";


import Portfolio from "./Portfolio";
import Skills from "./Skills";
import Contact from "./Contact";

const fullText = "Crafting Modern Digital Experiences";

const Home = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  // Typing effect
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 140);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <main
      id="home"
      className={`min-vh-100 d-flex align-items-center ${isDark ? "text-light" : "text-dark"
        }`}
      style={{
        background: isDark ? "#020617" : "#f8fafc",
        transition: "all 0.3s ease",
      }}
    >
      <div className="container py-5">

        {/* HERO SECTION */}
        <section className="row align-items-center gy-5">

          {/* LEFT */}
          <div className="col-lg-6">
            <span
              className={`badge mb-3 px-3 py-2 ${isDark
                ? "bg-secondary bg-opacity-25 text-info"
                : "bg-info bg-opacity-10 text-primary"
                }`}
            >
              Full-Stack Developer
            </span>

            <h1 className="display-4 fw-bold mt-3">
              {text}
              <span className="typing-cursor">|</span>
            </h1>

            <p className={`fs-5 mt-4 mb-4 ${isDark ? "text-secondary" : "text-muted"}`}>
              I design and develop high-performance web applications with
              clean architecture, modern UI, and scalable backend systems.
            </p>

            {/* TECH STACK */}
            <div className="d-flex flex-wrap gap-2 mb-4">
              {["React", "Node.js", "Spring Boot", "MySQL", "Bootstrap"].map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-2 rounded-pill small ${isDark
                    ? "border border-secondary text-light"
                    : "border border-dark-subtle text-dark"
                    }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA BUTTONS */}
            <div className="d-flex gap-3">
              <Link
                to="/portfolio"
                className="btn btn-info btn-lg rounded-pill px-4"
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className={`btn btn-lg rounded-pill px-4 ${isDark ? "btn-outline-info" : "btn-outline-dark"
                  }`}
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-6 text-center">
            <div
              className={`p-4 rounded-4 ${isDark ? "border border-secondary" : "border border-dark-subtle bg-white"
                }`}
            >
              <img
                src={profileImg}
                alt="Profile"
                className="rounded-circle mb-4"
                style={{
                  width: 180,
                  height: 180,
                  objectFit: "cover",
                }}
              />

              <div className="row text-center">
                {[
                  { label: "Years Experience", value: "2+" },
                  { label: "Projects Completed", value: "15+" },
                  { label: "Happy Clients", value: "10+" },
                ].map((stat) => (
                  <div key={stat.label} className="col-4">
                    <h4 className="fw-bold text-info">{stat.value}</h4>
                    <p className="small text-secondary">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </section>

        {/* ABOUT SECTION */}
        <section className="row mt-5 pt-4">
          <div className="col-lg-8">
            <h2 className="fw-bold mb-3">About Me</h2>
            <p className={`fs-5 ${isDark ? "text-secondary" : "text-muted"}`}>
              I focus on building clean, maintainable and user-friendly
              applications with a professional design approach.
            </p>
          </div>
        </section>



        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="row mt-5 pt-4">
          <Portfolio />
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="row mt-5 pt-4">
          <Skills />
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="row mt-5 pt-4">
          <Contact />
        </section>

      </div>
    </main >
  );
};

export default Home;
