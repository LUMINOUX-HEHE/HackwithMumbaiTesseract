import { Zap, FileText, Target, FlaskConical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useChatStore } from '@/stores/chatStore';
import { ChatMode } from '@/types/chat.types';

export function QuickActions() {
  const navigate = useNavigate();
  const setActiveMode = useChatStore(state => state.setActiveMode);

  const actions = [
    { label: 'Weekly Report', icon: FileText, mode: 'weekly-report', color: 'text-purple-400' },
    { label: 'Competitor Analysis', icon: Target, mode: 'competitor', color: 'text-blue-400' },
    { label: 'Run Simulation', icon: FlaskConical, mode: 'simulation', color: 'text-cyan-400' },
    { label: 'Strategic Guidance', icon: Zap, mode: 'guidance', color: 'text-primary' },
  ];

  const handleAction = (mode: string) => {
    setActiveMode(mode as ChatMode);
    navigate('/chat');
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      {actions.map((action, i) => (
        <button 
          key={i}
          onClick={() => handleAction(action.mode)}
          className="glass p-4 rounded-2xl border border-border flex flex-col items-center gap-3 hover:border-primary/50 hover:bg-white/5 transition-all group"
        >
          <div className={`p-3 rounded-xl bg-muted group-hover:scale-110 transition-transform ${action.color}`}>
            <action.icon size={20} />
          </div>
          <span className="text-xs font-bold text-text-secondary group-hover:text-white transition-colors">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
