
import React from 'react';
import { PERSONAL_INFO, TECHNICAL_SKILLS, SOFT_SKILLS, EDUCATION_DATA, CERTIFICATIONS_DATA } from '../constants';
import type { Skill } from '../types';

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
  <div className="bg-secondary p-4 rounded-lg flex items-center gap-4 hover:shadow-lg hover:shadow-accent/20 transition-shadow duration-300">
    <i className={`${skill.icon} text-accent text-2xl`}></i>
    <span className="font-medium text-text-primary">{skill.name}</span>
  </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6 border-b-2 border-accent pb-2 inline-block">{title}</h2>
        {children}
    </div>
);


const About: React.FC = () => {
  return (
    <section id="about" className="py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">About Me</h1>
            <p className="text-lg text-text-secondary">A little bit about my journey and skills.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1 flex justify-center">
            <img src="https://picsum.photos/seed/anusha-about/300/300" alt="Anusha Kandregula" className="rounded-full w-60 h-60 border-4 border-secondary shadow-xl"/>
          </div>
          <div className="md:col-span-2 bg-secondary p-6 rounded-lg flex items-center">
            <p className="text-text-primary text-left">
              {PERSONAL_INFO.bio}
            </p>
          </div>
        </div>

        <Section title="Technical Skills">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {TECHNICAL_SKILLS.map(skill => <SkillCard key={skill.name} skill={skill} />)}
            </div>
        </Section>
        
        <Section title="Soft Skills">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {SOFT_SKILLS.map(skill => <SkillCard key={skill.name} skill={skill} />)}
            </div>
        </Section>

        <Section title="Education">
            <div className="space-y-6">
                {EDUCATION_DATA.map((edu, index) => (
                    <div key={index} className="bg-secondary p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-white">{edu.degree}</h3>
                            <span className="text-sm text-accent font-semibold">{edu.year}</span>
                        </div>
                        <p className="text-text-secondary">{edu.institution}</p>
                        <p className="text-text-primary mt-1">{edu.score}</p>
                    </div>
                ))}
            </div>
        </Section>
        
        <Section title="Certifications">
            <ul className="list-disc list-inside space-y-2 bg-secondary p-6 rounded-lg">
                {CERTIFICATIONS_DATA.map((cert, index) => (
                    <li key={index} className="text-text-primary">
                        <span className="font-semibold">{cert.name}</span> from {cert.issuer} ({cert.year})
                    </li>
                ))}
            </ul>
        </Section>

      </div>
    </section>
  );
};

export default About;
