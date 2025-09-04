
import React from 'react';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
        onClick={onClose}
    >
      <div 
        className="bg-secondary rounded-lg overflow-hidden shadow-2xl max-w-2xl w-full relative transform transition-all duration-300 scale-95 hover:scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-white text-2xl z-10">
          <i className="fas fa-times"></i>
        </button>
        <div className="max-h-[90vh] overflow-y-auto">
            <img src={project.imageUrl.replace('/400/300', '/800/400')} alt={project.title} className="w-full h-64 object-cover" />
            <div className="p-8">
                <h2 className="text-3xl font-bold text-white mb-2">{project.title}</h2>
                <p className="text-accent mb-4">{project.category}</p>
                <p className="text-text-primary mb-6">{project.detailedDescription}</p>
                
                <h3 className="text-xl font-semibold text-white mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map(tech => (
                        <span key={tech} className="bg-border-color text-sm text-text-primary px-3 py-1 rounded-full">{tech}</span>
                    ))}
                </div>

                <div className="flex gap-4">
                    {project.githubUrl && project.githubUrl !== '#' && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-600 transition duration-300 flex items-center gap-2">
                            <i className="fab fa-github"></i> GitHub
                        </a>
                    )}
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="bg-accent text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-500 transition duration-300 flex items-center gap-2">
                            <i className="fas fa-external-link-alt"></i> Live Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
