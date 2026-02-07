import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  FileUp, 
  Table, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Upload,
  FileText,
  X
} from 'lucide-react';
import { useStore } from '../store';

const steps = [
  { id: 1, title: 'Company', icon: Building2 },
  { id: 2, title: 'Documents', icon: FileUp },
  { id: 3, title: 'Data', icon: Table },
  { id: 4, title: 'Confirm', icon: CheckCircle2 },
];

export function OnboardingPage() {
  const [step, setStep] = React.useState(1);
  const navigate = useNavigate();
  const { company, updateCompany } = useStore();

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else navigate('/dashboard');
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      <div className="max-w-4xl mx-auto w-full">
        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute h-0.5 bg-muted left-0 right-0 top-1/2 -translate-y-1/2 -z-10" />
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                step >= s.id ? 'bg-primary border-primary text-white scale-110' : 'bg-muted border-border text-text-secondary'
              }`}>
                <s.icon size={20} />
              </div>
              <span className={`text-xs font-medium ${step >= s.id ? 'text-white' : 'text-text-secondary'}`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="glass-dark rounded-3xl p-8 border border-border min-h-[500px] flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Company Information</h2>
                    <p className="text-text-secondary">Let's start with some basic details about your business.</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Company Name</label>
                      <input 
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:border-primary"
                        value={company?.name}
                        onChange={(e) => updateCompany({ name: e.target.value })}
                        placeholder="Acme Corp"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-secondary">Industry</label>
                      <input 
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:border-primary"
                        value={company?.industry}
                        onChange={(e) => updateCompany({ industry: e.target.value })}
                        placeholder="Technology"
                      />
                    </div>
                  </div>
                                      <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Brief Description</label>
                    <textarea 
                      className="w-full bg-muted border border-border rounded-xl px-4 py-3 outline-none focus:border-primary min-h-[120px]"
                      value={company?.description}
                      onChange={(e) => updateCompany({ description: e.target.value })}
                      placeholder="What does your company do?"
                    />
                  </div>

                  <div className="pt-4">
                    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-white">Don't have a company yet?</p>
                        <p className="text-xs text-text-secondary">Start with our "Idea Lab" to brainstorm your next big thing.</p>
                      </div>
                      <button 
                        onClick={() => {
                          useStore.getState().setActiveMode('idea-lab');
                          navigate('/chat');
                        }}
                        className="px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
                      >
                        Go to Idea Lab
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Upload PDF Documents</h2>
                    <p className="text-text-secondary">Upload reports, strategy docs, or financial statements for AI analysis.</p>
                  </div>
                  <div className="border-2 border-dashed border-border rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors cursor-pointer group">
                    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="text-primary" size={32} />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">Click to upload or drag & drop</p>
                      <p className="text-sm text-text-secondary">PDF files up to 20MB</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {company?.uploadedFiles.filter(f => f.type === 'pdf').map(file => (
                      <div key={file.id} className="flex items-center justify-between p-3 bg-muted rounded-xl border border-border">
                        <div className="flex items-center gap-3">
                          <FileText className="text-primary" size={20} />
                          <div>
                            <p className="text-sm font-medium">{file.name}</p>
                            <p className="text-xs text-text-secondary">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                          </div>
                        </div>
                        <button className="text-text-secondary hover:text-red-400">
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Upload CSV Metrics</h2>
                    <p className="text-text-secondary">Provide your quantitative data like revenue, churn, and sales figures.</p>
                  </div>
                  <div className="border-2 border-dashed border-border rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-primary/50 transition-colors cursor-pointer group">
                    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Table className="text-accent" size={32} />
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">Click to upload CSV data</p>
                      <p className="text-sm text-text-secondary">metrics_q4_2024.csv</p>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6 text-center py-12">
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-3xl font-bold">Ready to Analyze!</h2>
                  <p className="text-text-secondary max-w-md mx-auto">
                    We've gathered your company info and data. Our AI is ready to generate your dashboard and deep analysis.
                  </p>
                  <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto mt-8">
                    <div className="p-4 bg-muted rounded-2xl border border-border">
                      <p className="text-2xl font-bold">3</p>
                      <p className="text-xs text-text-secondary">Documents</p>
                    </div>
                    <div className="p-4 bg-muted rounded-2xl border border-border">
                      <p className="text-2xl font-bold">1</p>
                      <p className="text-xs text-text-secondary">CSV Files</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-8 pt-8 border-t border-border">
            <button 
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:bg-muted transition-colors disabled:opacity-50"
            >
              <ChevronLeft size={20} /> Back
            </button>
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              {step === 4 ? 'Go to Dashboard' : 'Next Step'} <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
