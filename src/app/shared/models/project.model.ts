export interface Project {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'archived';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}
