
import React from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onReadMore: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onReadMore }) => {
  return (
    <div className="bg-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
      <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover"/>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-text-secondary mb-4 flex-grow">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map(tech => (
                <span key={tech} className="bg-border-color text-xs text-text-secondary px-2 py-1 rounded-full">{tech}</span>
            ))}
        </div>
        <button
          onClick={() => onReadMore(project)}
          className="mt-auto w-full bg-accent text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-500 transition duration-300"
        >
          Read More
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
