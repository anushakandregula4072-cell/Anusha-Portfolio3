
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! This is a demo form.');
  };

  return (
    <section id="contact" className="py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Contact Me</h1>
        <p className="text-lg text-text-secondary">I'm open to new opportunities. Let's get in touch.</p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-secondary p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <i className="fas fa-envelope text-accent text-xl"></i>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-text-primary hover:text-accent transition-colors">{PERSONAL_INFO.email}</a>
            </div>
             <div className="flex items-center gap-4">
              <i className="fab fa-linkedin text-accent text-xl"></i>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-accent transition-colors">LinkedIn</a>
            </div>
             <div className="flex items-center gap-4">
              <i className="fab fa-github text-accent text-xl"></i>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-text-primary hover:text-accent transition-colors">GitHub</a>
            </div>
          </div>
        </div>
        <div className="bg-secondary p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input type="text" id="name" placeholder="Your Name" required className="w-full bg-border-color border border-gray-600 rounded-lg p-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input type="email" id="email" placeholder="Your Email" required className="w-full bg-border-color border border-gray-600 rounded-lg p-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" placeholder="Your Message" rows={4} required className="w-full bg-border-color border border-gray-600 rounded-lg p-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"></textarea>
            </div>
            <button type="submit" className="w-full bg-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition duration-300">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
