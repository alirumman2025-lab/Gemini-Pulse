
export type ModelType = 'gemini-3-pro-preview' | 'gemini-3-flash-preview';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  model?: ModelType;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  model: ModelType;
}

export interface ModelOption {
  id: ModelType;
  name: string;
  description: string;
  icon: string;
  color: string;
}
