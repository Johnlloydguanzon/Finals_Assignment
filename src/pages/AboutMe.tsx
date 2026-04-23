import React from 'react';

const AboutMe: React.FC = () => {
  return (
    <div className="page-container">
      <h1>About Me</h1>
      <div className="content-section">
        <h2>Professional Background</h2>
        <p>
          I am a passionate web developer specializing in React and TypeScript.
          With experience in building modern, responsive web applications.
        </p>
      </div>
      <div className="content-section">
        <h2>Skills</h2>
        <ul>
          <li>React & TypeScript</li>
          <li>Modern JavaScript (ES6+)</li>
          <li>State Management (Context API)</li>
          <li>Responsive Design</li>
        </ul>
      </div>
      <div className="content-section">
        <h2>Interests</h2>
        <p>
          I enjoy learning new technologies, contributing to open source,
          and building user-friendly applications.
        </p>
      </div>
    </div>
  );
};

export default AboutMe;
