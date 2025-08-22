export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Tool {
  id: string;
  name: string;
  url: string;
  category: string;
  description?: string;
  icon?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  replitUrl: string;
  category: string;
  tags: string;
  imageUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  replitUrl: string;
  deployStatus: 'not_deployed' | 'deploying' | 'deployed' | 'failed';
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User, token: string) => void;
}

export interface ToolsState {
  tools: Tool[];
  favorites: Tool[];
  fetchTools: () => Promise<void>;
  fetchFavorites: () => Promise<void>;
  toggleFavorite: (toolId: string) => Promise<void>;
}

export interface TemplatesState {
  templates: Template[];
  fetchTemplates: (category?: string) => Promise<void>;
}

export interface ProjectsState {
  projects: Project[];
  fetchProjects: () => Promise<void>;
  createProject: (name: string, replitUrl: string) => Promise<void>;
  updateDeployStatus: (projectId: string, status: Project['deployStatus']) => Promise<void>;
}
