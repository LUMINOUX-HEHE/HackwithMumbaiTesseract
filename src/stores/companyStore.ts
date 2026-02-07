import { create } from 'zustand';
import { Company, CompanyFile } from '../types/company.types';

interface CompanyStore {
  company: Company | null;
  updateCompany: (data: Partial<Company>) => void;
  addFile: (file: CompanyFile) => void;
  removeFile: (id: string) => void;
}

export const useCompanyStore = create<CompanyStore>((set) => ({
  company: {
    id: 'c1',
    name: '',
    industry: '',
    size: '',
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
  removeFile: (id) => set((state) => ({
    company: state.company ? {
      ...state.company,
      uploadedFiles: state.company.uploadedFiles.filter(f => f.id !== id)
    } : null
  })),
}));
