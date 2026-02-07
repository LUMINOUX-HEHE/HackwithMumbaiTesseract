import {
  ArrowUpRight,
  Zap,
  Rocket,
  DollarSign,
  Users,
  Settings
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useDashboardStore } from '@/stores/dashboardStore';
import { useCompanyStore } from '@/stores/companyStore';
import { useChatStore } from '@/stores/chatStore';
import { useUIStore } from '@/stores/uiStore';
import { StatCard } from '@/components/dashboard/StatCard';
import { AlertCard } from '@/components/dashboard/AlertCard';
import { AlertDetailModal } from '@/components/dashboard/AlertDetailModal';

const chartData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 55000 },
  { name: 'Jun', revenue: 67000 },
  { name: 'Jul', revenue: 72000 },
];

const sparklineData = [{ value: 10 }, { value: 15 }, { value: 12 }, { value: 18 }, { value: 20 }, { value: 15 }, { value: 25 }];

export function DashboardPage() {
  const { alerts, metrics } = useDashboardStore();
  const company = useCompanyStore(state => state.company);
  const setActiveMode = useChatStore(state => state.setActiveMode);
  const activeModal = useUIStore(state => state.activeModal);
  const navigate = useNavigate();

  return (
    <div className="space-y-10 pb-20">
      {/* AI Summary Banner / Startup Welcome */}
      {!company || company.uploadedFiles.length === 0 ? (
        <div className="relative overflow-hidden p-10 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-primary/5 to-card border border-primary/30 shadow-2xl group">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-24 h-24 bg-primary/20 rounded-[2rem] flex items-center justify-center shrink-0 shadow-inner border border-primary/20 group-hover:scale-110 transition-transform duration-500">
              <Rocket className="text-primary" size={48} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-black text-white mb-3 tracking-tight">Launch your Startup Journey</h3>
              <p className="text-text-secondary max-w-2xl leading-relaxed text-sm">
                Unlock your growth potential. Our <span className="text-primary font-bold italic">Idea Lab</span> helps you brainstorm and validate business models with strategic AI guidance.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveMode('idea-lab');
                navigate('/chat');
              }}
              className="px-10 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/30 flex items-center gap-3 group/btn"
            >
              Enter Idea Lab <ArrowUpRight className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </button>
          </div>
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary/10 rounded-full blur-[100px] opacity-50 pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] opacity-50 pointer-events-none"></div>
        </div>
      ) : (
        <div className="relative overflow-hidden p-8 rounded-[2rem] bg-glass-premium border border-white/5">
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0 border border-primary/10">
              <Zap className="text-primary fill-primary" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-xl text-white">AI Growth Summary</h3>
              <p className="text-text-secondary mt-2 max-w-3xl leading-relaxed">
                Your metrics are trending positively this week with <span className="text-white font-bold">2 critical alerts</span> requiring attention. Revenue is projected to hit <span className="text-primary font-bold">$80k</span> by month-end.
              </p>
            </div>
          </div>
        </div>
      )
      }

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((stat, idx) => (
          <StatCard
            key={idx}
            label={stat.label}
            value={stat.value}
            symbol={stat.label === 'Total Revenue' ? 'MRR' : 'Active'}
            change={stat.change}
            trend={stat.trend as any}
            chartData={sparklineData}
            price={stat.trend === 'up' ? 'Trending Up' : 'Needs Focus'}
            icon={stat.icon === 'DollarSign' ? <DollarSign size={20} /> : <Users size={20} />}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-premium p-8 rounded-[2.5rem] border border-white/5">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest mb-1">Performance Overview</p>
              <h3 className="text-2xl font-bold text-white">Revenue Growth</h3>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/5 rounded-xl text-xs font-bold text-white border border-white/5">7 Days</button>
              <button className="px-4 py-2 hover:bg-white/5 rounded-xl text-xs font-bold text-text-secondary transition-all">30 Days</button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#262626" opacity={0.5} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#737373', fontSize: 11, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#737373', fontSize: 11, fontWeight: 600 }}
                  dx={-10}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{ stroke: '#8b5cf6', strokeWidth: 1 }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8b5cf6"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="glass-premium p-8 rounded-[2.5rem] border border-white/5 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              Daily Alerts
              <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full font-black">{alerts.length}</span>
            </h3>
            <button className="text-[10px] text-text-secondary font-bold uppercase tracking-widest hover:text-white transition-all">View All</button>
          </div>

          <div className="space-y-4 flex-1">
            {alerts.slice(0, 3).map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>

          <button className="w-full mt-8 py-4 rounded-2xl bg-white/5 border border-white/5 text-text-secondary text-xs font-bold hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2">
            AI Settings <Settings size={14} />
          </button>
        </div>
      </div>

      {
        activeModal?.startsWith('alert-') && (
          <AlertDetailModal alertId={activeModal} />
        )
      }
    </div >
  );
}
