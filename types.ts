
export interface Skill {
  name: string;
  icon: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  detailedDescription: string;
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Education {
    degree: string;
    institution: string;
    score: string;
    year: string;
}

export interface Experience {
    title: string;
    company: string;
    date: string;
    description: string;
}

export interface Certification {
    name: string;
    issuer: string;
    year: string;
}
