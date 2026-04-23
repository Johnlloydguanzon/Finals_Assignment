import React from 'react';

const ContactMe: React.FC = () => {
  return (
    <div className="page-container">
      <h1>Contact Me</h1>
      <div className="content-section">
        <h2>Get In Touch</h2>
        <p>Feel free to reach out through any of the following channels:</p>
        
        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <p>contact@example.com</p>
          </div>
          
          <div className="contact-item">
            <h3>Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          
          <div className="contact-item">
            <h3>Social Media</h3>
            <p>LinkedIn | GitHub | Twitter</p>
          </div>
        </div>
      </div>
      
      <div className="content-section">
        <h2>Location</h2>
        <p>Based in [Your City], available for remote opportunities worldwide.</p>
      </div>
    </div>
  );
};

export default ContactMe;
