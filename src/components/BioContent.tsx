import React from 'react';

const BioContent: React.FC = () => {
  return (
    <div className="bio-content">
      <h2>Professional Bio</h2>
      <p>
        Experienced full-stack developer with a passion for creating elegant solutions
        to complex problems. Specialized in React ecosystem and modern web technologies.
      </p>
      <div className="bio-highlights">
        <div className="highlight-item">
          <h3>Experience</h3>
          <p>5+ years in web development</p>
        </div>
        <div className="highlight-item">
          <h3>Projects</h3>
          <p>20+ completed applications</p>
        </div>
        <div className="highlight-item">
          <h3>Focus</h3>
          <p>User experience & performance</p>
        </div>
      </div>
    </div>
  );
};

export default BioContent;
