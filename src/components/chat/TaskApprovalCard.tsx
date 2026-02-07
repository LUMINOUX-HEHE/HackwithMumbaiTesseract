import { Check, X, Mail, Calendar, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface TaskApprovalCardProps {
  type: 'email' | 'meeting' | 'social';
  title: string;
  details: any;
}

export function TaskApprovalCard({ type, title, details }: TaskApprovalCardProps) {
  const handleApprove = () => {
    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} executed successfully!`);
  };

  return (
    <div className="my-4 glass p-6 rounded-2xl border border-border bg-gradient-to-br from-red-500/5 to-transparent">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center text-red-400">
            {type === 'email' ? <Mail size={20} /> : <Calendar size={20} />}
          </div>
          <h4 className="font-bold text-sm">{title}</h4>
        </div>
        <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Requires Approval</span>
      </div>

      <div className="bg-muted/30 rounded-xl p-4 border border-border mb-6">
        {type === 'email' && (
          <div className="space-y-2">
            <div className="flex text-xs">
              <span className="text-text-secondary w-16">To:</span>
              <span className="text-white font-medium">{details.to}</span>
            </div>
            <div className="flex text-xs">
              <span className="text-text-secondary w-16">Subject:</span>
              <span className="text-white font-medium">{details.subject}</span>
            </div>
            <div className="mt-3 text-xs text-text-secondary leading-relaxed italic">
              "{details.body}"
            </div>
          </div>
        )}
        {type === 'meeting' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <Clock size={14} className="text-text-secondary" />
              <span className="text-white font-medium">{details.time}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Users size={14} className="text-text-secondary" />
              <span className="text-white font-medium">{details.attendees.join(', ')}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button 
          onClick={handleApprove}
          className="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <Check size={16} /> Approve & Execute
        </button>
        <button className="px-4 py-2.5 bg-muted border border-border rounded-xl text-text-secondary hover:text-white transition-colors">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

import { Users } from 'lucide-react';
