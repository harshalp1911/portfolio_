export interface Project {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  showDemo?: boolean;
  showGithub?: boolean;
  order?: number;
  technologies: string[];
  featured: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

// Projects saved before the checkboxes existed have no flag: show the button if its link is filled
export const demoLink = (project: Project): string | undefined =>
  (project.showDemo ?? true) && project.demoUrl ? project.demoUrl : undefined;

export const githubLink = (project: Project): string | undefined =>
  (project.showGithub ?? true) && project.githubUrl ? project.githubUrl : undefined;

export interface Post {
  _id: string;
  title: string;
  content: string;
  imageUrl?: string;
  caption?: string;
  likes: number;
  comments: Comment[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  author: string;
  content: string;
  createdAt: string;
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency: number;
  visible: boolean;
  order: number;
}

export interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
}

export interface DashboardStats {
  projectCount: number;
  postCount: number;
  messageCount: number;
  recentProjects: Pick<Project, '_id' | 'title' | 'imageUrl'>[];
}
