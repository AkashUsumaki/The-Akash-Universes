export type SkillCategory =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'aiml'
  | 'genai'
  | 'tools';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  /** relative importance — drives node size */
  weight: number;
}

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  languages: 'LANGUAGES',
  frontend: 'FRONTEND',
  backend: 'BACKEND',
  databases: 'DATABASES',
  aiml: 'AI / ML',
  genai: 'GEN AI',
  tools: 'TOOLS',
};

export const SKILLS: Skill[] = [
  { id: 'c', name: 'C', category: 'languages', description: 'Foundation language for systems and problem solving.', weight: 0.8 },
  { id: 'java', name: 'Java', category: 'languages', description: 'Object-oriented language for robust applications.', weight: 0.8 },
  { id: 'python', name: 'Python', category: 'languages', description: 'Primary language for AI/ML and backend scripting.', weight: 1.15 },
  { id: 'javascript', name: 'JavaScript', category: 'languages', description: 'The language of the modern web.', weight: 1.1 },
  { id: 'html', name: 'HTML', category: 'frontend', description: 'Semantic structure for the web.', weight: 0.75 },
  { id: 'css', name: 'CSS', category: 'frontend', description: 'Styling, layout and visual polish.', weight: 0.75 },
  { id: 'react', name: 'React', category: 'frontend', description: 'Library for building modern interactive frontend interfaces.', weight: 1.15 },
  { id: 'angular', name: 'Angular', category: 'frontend', description: 'Full framework for structured web applications.', weight: 0.85 },
  { id: 'vite', name: 'Vite', category: 'frontend', description: 'Lightning-fast frontend tooling and builds.', weight: 0.7 },
  { id: 'node', name: 'Node.js', category: 'backend', description: 'JavaScript runtime for scalable backend services.', weight: 1.0 },
  { id: 'express', name: 'Express.js', category: 'backend', description: 'Minimal web framework for REST APIs.', weight: 0.85 },
  { id: 'fastapi', name: 'FastAPI', category: 'backend', description: 'High-performance Python API framework.', weight: 0.85 },
  { id: 'mongodb', name: 'MongoDB', category: 'databases', description: 'NoSQL database for flexible data models.', weight: 0.85 },
  { id: 'mysql', name: 'MySQL', category: 'databases', description: 'Relational database for structured data.', weight: 0.8 },
  { id: 'postgresql', name: 'PostgreSQL', category: 'databases', description: 'Advanced open-source relational database.', weight: 0.8 },
  { id: 'ml', name: 'Machine Learning', category: 'aiml', description: 'Models that learn patterns from data.', weight: 1.1 },
  { id: 'dl', name: 'Deep Learning', category: 'aiml', description: 'Neural networks for complex perception tasks.', weight: 1.0 },
  { id: 'nlp', name: 'NLP', category: 'aiml', description: 'Understanding and generating human language.', weight: 0.9 },
  { id: 'cv', name: 'Computer Vision', category: 'aiml', description: 'Making sense of images and video.', weight: 0.9 },
  { id: 'yolo', name: 'YOLO', category: 'aiml', description: 'Real-time object detection.', weight: 0.8 },
  { id: 'roboflow', name: 'Roboflow', category: 'aiml', description: 'Dataset management and vision model training.', weight: 0.7 },
  { id: 'llm', name: 'LLMs', category: 'genai', description: 'Large language models for generation and reasoning.', weight: 1.05 },
  { id: 'rag', name: 'RAG', category: 'genai', description: 'Retrieval-augmented generation for grounded answers.', weight: 0.95 },
  { id: 'vectordb', name: 'Vector Databases', category: 'genai', description: 'Semantic search over embeddings.', weight: 0.85 },
  { id: 'langchain', name: 'LangChain', category: 'genai', description: 'Orchestration framework for LLM applications.', weight: 0.9 },
  { id: 'git', name: 'Git', category: 'tools', description: 'Version control for every project.', weight: 0.85 },
  { id: 'github', name: 'GitHub', category: 'tools', description: 'Collaboration and code hosting.', weight: 0.85 },
  { id: 'vscode', name: 'VS Code', category: 'tools', description: 'Primary development environment.', weight: 0.7 },
  { id: 'gcp', name: 'Google Cloud Platform', category: 'tools', description: 'Cloud infrastructure and AI services.', weight: 0.85 },
  { id: 'vercel', name: 'Vercel', category: 'tools', description: 'Deployment for frontend applications.', weight: 0.7 },
  { id: 'render', name: 'Render', category: 'tools', description: 'Cloud hosting for backend services.', weight: 0.7 },
  { id: 'hf', name: 'Hugging Face', category: 'tools', description: 'Model hub for AI/ML experimentation.', weight: 0.8 },
];

export const skillDescription = (s: Skill) =>
  s.description ?? SKILL_CATEGORY_LABELS[s.category];
