export type ChatMode = 
  | 'competitor' 
  | 'weekly-report' 
  | 'task-recommendation' 
  | 'sales-propagation' 
  | 'simulation' 
  | 'guidance' 
  | 'execution'
  | 'idea-lab';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: ChatMode;
  timestamp: string;
  metadata?: any;
}

export interface ChatSession {
  id: string;
  title: string;
  mode: ChatMode;
  lastMessage: string;
  timestamp: string;
}

export interface TaskRecommendation {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

export interface SimulationResult {
  scenario: string;
  outcome: string;
  riskScore: number;
  projections: { label: string; value: number }[];
}

export interface CompetitorData {
  name: string;
  offering: string;
  strategy: string;
  pricing: string;
}
