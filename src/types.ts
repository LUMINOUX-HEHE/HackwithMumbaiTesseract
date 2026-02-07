export interface User {
  id: string;
  name: string;
  email: string;
  companyName?: string;
  avatar?: string;
}

export interface Company {
  name: string;
  industry: string;
  size: string;
  website?: string;
  description?: string;
  uploadedFiles: { id: string; name: string; type: 'pdf' | 'csv'; size: number; date: string }[];
}

export interface Metric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'warning' | 'info';
  timestamp: string;
  category: string;
}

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
  mode?: ChatMode;
  timestamp: string;
  metadata?: any;
}
