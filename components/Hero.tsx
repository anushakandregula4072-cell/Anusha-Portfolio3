
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import type { Page } from '../App';

interface HeroProps {
  setActivePage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setActivePage }) => {
  return (
    <section id="home" className="flex items-center justify-center text-center min-h-[calc(100vh-10rem)]">
      <div className="max-w-4xl mx-auto">
        <img
          src="https://picsum.photos/seed/anusha/200"
          alt="Anusha Kandregula"
          className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-accent shadow-lg"
        />
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
          {PERSONAL_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl text-accent mb-6">
          {PERSONAL_INFO.title}
        </p>
        <p className="text-lg text-text-primary max-w-2xl mx-auto mb-8">
          Welcome to my portfolio. I transform data into compelling stories and build efficient solutions bridging engineering and analytics.
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setActivePage('portfolio')}
            className="bg-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition duration-300 transform hover:scale-105"
          >
            View My Projects
          </button>
          <button
            onClick={() => setActivePage('contact')}
            className="bg-secondary text-text-primary font-bold py-3 px-6 rounded-lg hover:bg-border-color transition duration-300"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
