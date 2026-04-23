import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';

type ContactValues = {
  sender: string;
  message: string;
};

const ContactForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactValues>();
  const [submitted, setSubmitted] = React.useState(false);
  
  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    console.log('Form submitted:', data);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  
  return (
    <div className="contact-form-container">
      <h2>Send Me a Message</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <div className="form-group">
          <label htmlFor="sender">Your Name</label>
          <input
            id="sender"
            type="text"
            {...register('sender', { required: 'Name is required' })}
            className={errors.sender ? 'error' : ''}
          />
          {errors.sender && <span className="error-message">{errors.sender.message}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={5}
            {...register('message', { required: 'Message is required' })}
            className={errors.message ? 'error' : ''}
          />
          {errors.message && <span className="error-message">{errors.message.message}</span>}
        </div>
        
        <button type="submit" className="submit-button">
          Send Message
        </button>
        
        {submitted && (
          <div className="success-message">
            Message sent successfully!
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
