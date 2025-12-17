import React from 'react';
import SkillCard from '../components/SkillCard';
const skillsList = [
  { name: 'HTML', level: 'Expert' },
  { name: 'CSS', level: 'Expert' },
  { name: 'JavaScript', level: 'Advanced' },
  { name: 'React', level: 'Advanced' },
  { name: 'Node.js', level: 'Intermediate' },
  { name: 'MongoDB', level: 'Intermediate' },
];

const Skills = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">My Skills</h1>
      <div className="row">
        {skillsList.map((skill, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm text-center p-3">
              <h5 className="card-title">{skill.name}</h5>
              <p className="card-text">{skill.level}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
