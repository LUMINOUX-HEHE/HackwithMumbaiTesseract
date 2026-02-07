import { create } from 'zustand';
import { ChatMode, Message, ChatSession } from '../types/chat.types';

interface ChatStore {
  activeMode: ChatMode;
  messages: Message[];
  history: ChatSession[];
  isTyping: boolean;
  setActiveMode: (mode: ChatMode) => void;
  addMessage: (msg: Message) => void;
  setTyping: (status: boolean) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  activeMode: 'guidance',
  messages: [],
  history: [
    { id: '1', title: 'Q4 Revenue Analysis', mode: 'guidance', lastMessage: 'The revenue growth looks promising...', timestamp: '2h ago' },
    { id: '2', title: 'Competitor Research', mode: 'competitor', lastMessage: 'TechFlow has released a new...', timestamp: '1d ago' },
  ],
  isTyping: false,
  setActiveMode: (mode) => set({ activeMode: mode }),
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  setTyping: (status) => set({ isTyping: status }),
  clearChat: () => set({ messages: [] }),
}));
