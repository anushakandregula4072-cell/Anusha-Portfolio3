
import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filters = useMemo(() => ['All', ...Array.from(new Set(PROJECTS.map(p => p.category)))], []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="portfolio" className="py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">My Portfolio</h1>
        <p className="text-lg text-text-secondary">A collection of my work and projects.</p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
              activeFilter === filter
                ? 'bg-accent text-white'
                : 'bg-secondary text-text-secondary hover:bg-border-color hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} onReadMore={openModal} />
        ))}
      </div>
      
      {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
    </section>
  );
};

export default Portfolio;
