import React from 'react';
import { useTheme } from '../context/ThemeContext';
import ScrollReveal from '../components/ScrollReveal';

const skillsList = [
  { name: 'HTML', level: 'Expert' },
  { name: 'CSS', level: 'Expert' },
  { name: 'JavaScript', level: 'Advanced' },
  { name: 'React', level: 'Advanced' },
  { name: 'Node.js', level: 'Intermediate' },
  { name: 'MongoDB', level: 'Intermediate' },
];

const Skills = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="container py-5">
      <ScrollReveal>
        <h1 className={`text-center mb-5 fw-bold ${isDark ? "text-light" : "text-dark"}`}>
          My Skills
        </h1>
        <div className="row">
          {skillsList.map((skill, index) => (
            <div key={index} className="col-md-4 mb-4">
              <ScrollReveal delay={index * 100}>
                <div
                  className={`card h-100 shadow-sm text-center p-3 border-0 rounded-4 ${isDark ? "bg-dark text-light border-secondary" : "bg-white text-dark"
                    }`}
                  style={{ transition: 'transform 0.3s ease' }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <h5 className="card-title fw-bold">{skill.name}</h5>
                  <p className={`card-text mb-0 ${isDark ? "text-info" : "text-primary"}`}>
                    {skill.level}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
};

export default Skills;
