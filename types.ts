export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface Project {
  title: string;
  tech: string;
  description: string;
}
