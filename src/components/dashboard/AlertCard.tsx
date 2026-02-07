import { AlertTriangle, AlertCircle, Info, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Alert } from '@/types/dashboard.types';
import { useUIStore } from '@/stores/uiStore';

export function AlertCard({ alert }: { alert: Alert }) {
  const setActiveModal = useUIStore(state => state.setActiveModal);

  const getSeverityStyles = () => {
    switch(alert.severity) {
      case 'critical': return "bg-red-500/20 text-red-500";
      case 'warning': return "bg-yellow-500/20 text-yellow-500";
      case 'info': return "bg-blue-500/20 text-blue-500";
    }
  };

  const Icon = alert.severity === 'critical' ? AlertTriangle : 
               alert.severity === 'warning' ? AlertCircle : Info;

  return (
    <div 
      onClick={() => setActiveModal(`alert-${alert.id}`)}
      className="p-4 rounded-2xl bg-muted/50 border border-border hover:bg-muted transition-colors cursor-pointer group"
    >
      <div className="flex gap-3">
        <div className={cn("w-8 h-8 rounded-lg shrink-0 flex items-center justify-center", getSeverityStyles())}>
          <Icon size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{alert.title}</p>
            <span className="text-[10px] text-text-secondary uppercase">{alert.timestamp}</span>
          </div>
          <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
            {alert.description}
          </p>
        </div>
        <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={16} className="text-text-secondary" />
        </div>
      </div>
    </div>
  );
}
