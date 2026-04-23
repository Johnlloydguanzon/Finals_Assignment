import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="page-container">
      <h1>Welcome to My Personal Website</h1>
      <p>This is the home page showcasing my portfolio and projects.</p>
      <div className="content-section">
        <h2>About This Site</h2>
        <p>
          This website demonstrates modern React development with TypeScript,
          featuring modular component architecture and dynamic theming.
        </p>
      </div>
    </div>
  );
};

export default Home;
