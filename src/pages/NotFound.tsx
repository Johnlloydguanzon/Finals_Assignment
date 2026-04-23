import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="page-container">
      <h1>404 - Page Not Found</h1>
      <div className="content-section">
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link to="/" className="back-link">
          Go back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
