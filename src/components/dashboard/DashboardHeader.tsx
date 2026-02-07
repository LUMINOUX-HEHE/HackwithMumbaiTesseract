import { useAuthStore } from '@/stores/authStore';
import { useDashboardStore } from '@/stores/dashboardStore';

export function DashboardHeader() {
  const user = useAuthStore(state => state.user);
  const { timePeriod, setTimePeriod } = useDashboardStore();

  const periods = ['7 Days', '30 Days', '90 Days', '1 Year'];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {user?.name.split(' ')[0]}! 👋</h1>
        <p className="text-text-secondary mt-1">Here's what's happening with your business today.</p>
      </div>
      <div className="flex gap-2 bg-muted p-1 rounded-xl border border-border">
        {periods.map((p) => (
          <button 
            key={p}
            onClick={() => setTimePeriod(p)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              timePeriod === p ? 'bg-primary text-white shadow-md' : 'text-text-secondary hover:text-white'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
