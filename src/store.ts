import { create } from 'zustand';
import { User, Company, Alert, ChatMode, Message } from './types';

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  
  // Company
  company: Company | null;
  updateCompany: (data: Partial<Company>) => void;
  addFile: (file: any) => void;
  
  // Dashboard
  alerts: Alert[];
  
  // Chat
  activeMode: ChatMode;
  setActiveMode: (mode: ChatMode) => void;
  messages: Message[];
  addMessage: (msg: Message) => void;
  isTyping: boolean;
  setTyping: (status: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (email) => set({ 
    user: { id: '1', name: 'Alex Johnson', email, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    isAuthenticated: true 
  }),
  logout: () => set({ user: null, isAuthenticated: false }),
  
  company: {
    name: 'Acme Corp',
    industry: 'Technology',
    size: '50-200',
    uploadedFiles: []
  },
  updateCompany: (data) => set((state) => ({ 
    company: state.company ? { ...state.company, ...data } : null 
  })),
  addFile: (file) => set((state) => ({
    company: state.company ? { 
      ...state.company, 
      uploadedFiles: [...state.company.uploadedFiles, file] 
    } : null
  })),
  
  alerts: [
    { id: '1', title: 'Revenue Dip', description: 'Monthly recurring revenue is down by 4% in the last 7 days.', severity: 'warning', timestamp: '2h ago', category: 'Financial' },
    { id: '2', title: 'Competitor Launch', description: 'TechFlow just announced a new AI feature competing with our core product.', severity: 'critical', timestamp: '4h ago', category: 'Competitor' },
    { id: '3', title: 'Growth Opportunity', description: 'Sales in the APAC region have increased by 15% with zero extra spend.', severity: 'info', timestamp: '1d ago', category: 'Sales' }
  ],
  
  activeMode: 'guidance',
  setActiveMode: (mode) => set({ activeMode: mode }),
  messages: [],
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  isTyping: false,
  setTyping: (status) => set({ isTyping: status }),
}));
