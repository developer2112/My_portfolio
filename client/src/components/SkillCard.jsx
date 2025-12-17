import React from 'react';

const SkillCard = ({ skill }) => {
  return (
    <div className="card h-100 shadow-sm text-center p-3">
      <h5 className="card-title">{skill.name}</h5>
      <p className="card-text">{skill.level}</p>
      {/* Optional: add a progress bar */}
      <div className="progress mt-2">
        <div
          className="progress-bar bg-primary"
          role="progressbar"
          style={{ width: skill.percentage || '70%' }}
          aria-valuenow={skill.percentage ? parseInt(skill.percentage) : 70}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
    </div>
  );
};

export default SkillCard;
