import React from 'react';
import {
  Send,
  Paperclip,
  Target,
  FileText,
  CheckSquare,
  BarChart3,
  FlaskConical,
  HelpCircle,
  Rocket,
  PlusCircle,
  History,
  MoreVertical,
  Bot
} from 'lucide-react';
import { useChatStore } from '@/stores/chatStore';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/utils/cn';
import { ChatMode, Message } from '@/types/chat.types';
import { motion } from 'framer-motion';

// Specialized Components
import { CompetitorComparisonTable } from '@/components/chat/CompetitorComparisonTable';
import { SimulationResultCard } from '@/components/chat/SimulationResultCard';
import { TaskApprovalCard } from '@/components/chat/TaskApprovalCard';

const modes = [
  { id: 'idea-lab', name: 'Idea Lab (Free-for-All)', icon: HelpCircle, desc: 'Discuss new startup ideas and business models', color: 'text-yellow-400' },
  { id: 'competitor', name: 'Competitor Analysis', icon: Target, desc: 'Analyze competitor strategies and positioning', color: 'text-blue-400' },
  { id: 'weekly-report', name: 'Weekly Report', icon: FileText, desc: 'Generate automated weekly performance reports', color: 'text-purple-400' },
  { id: 'task-recommendation', name: 'Task Recommendations', icon: CheckSquare, desc: 'Get AI-suggested action items and priorities', color: 'text-green-400' },
  { id: 'sales-propagation', name: 'Sales Propagation', icon: BarChart3, desc: 'Craft sales strategies and outreach content', color: 'text-orange-400' },
  { id: 'simulation', name: 'Simulation', icon: FlaskConical, desc: 'Explore what-if scenarios and outcomes', color: 'text-cyan-400' },
  { id: 'guidance', name: 'Guidance', icon: HelpCircle, desc: 'Get explanations and strategic advice', color: 'text-pink-400' },
  { id: 'execution', name: 'Task Execution', icon: Rocket, desc: 'Draft emails, schedule tasks, and take action', color: 'text-red-400' },
];

export function ChatPage() {
  const { activeMode, setActiveMode, messages, addMessage, isTyping, setTyping } = useChatStore();
  const user = useAuthStore(state => state.user);
  const [input, setInput] = React.useState('');
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      mode: activeMode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    addMessage(userMsg);
    setInput('');
    setTyping(true);

    // Mock AI Response Logic
    setTimeout(() => {
      let metadata: any = null;
      let content = `I've analyzed your request in **${activeMode.replace('-', ' ')}** mode. Based on our current data, here is the detailed breakdown:`;

      if (activeMode === 'competitor') {
        metadata = {
          type: 'competitor-table',
          data: [
            { name: 'TechFlow', offering: 'Cloud AI', strategy: 'Low pricing', pricing: '$19/mo' },
            { name: 'DataNexus', offering: 'Enterprise BI', strategy: 'Deep integrations', pricing: '$499/mo' },
            { name: 'AcmeBI', offering: 'Market Analytics', strategy: 'User-friendly UI', pricing: '$49/mo' }
          ]
        };
      } else if (activeMode === 'simulation') {
        metadata = {
          type: 'simulation-card',
          data: {
            scenario: 'Expansion into EMEA Region',
            outcome: 'Highly favorable. Expected to increase MRR by 18% within 6 months with minimal risk.',
            riskScore: 3,
            projections: [
              { label: 'Projected Revenue', value: 125000 },
              { label: 'Customer Acquisition', value: 450 }
            ]
          }
        };
      } else if (activeMode === 'execution') {
        metadata = {
          type: 'task-approval',
          data: {
            type: 'email',
            title: 'Draft: Q4 Strategy Update',
            details: {
              to: 'stakeholders@acme.com',
              subject: 'Q4 Business Intelligence Update',
              body: 'Hello Team, I am sharing our latest AI-driven insights for Q4. We have identified key growth areas in...'
            }
          }
        };
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        mode: activeMode,
        content,
        metadata,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      addMessage(aiMsg);
      setTyping(false);
    }, 1500);
  };

  const renderMetadata = (msg: Message) => {
    if (!msg.metadata) return null;

    switch (msg.metadata.type) {
      case 'competitor-table':
        return <CompetitorComparisonTable data={msg.metadata.data} />;
      case 'simulation-card':
        return <SimulationResultCard result={msg.metadata.data} />;
      case 'task-approval':
        return <TaskApprovalCard {...msg.metadata.data} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex gap-6 overflow-hidden">
      {/* Sidebar Modes */}
      <div className="w-80 flex flex-col gap-6 shrink-0">
        <div className="glass p-4 rounded-3xl border border-border flex flex-col h-full overflow-hidden">
          <div className="flex items-center justify-between px-2 mb-4">
            <h3 className="font-bold flex items-center gap-2">
              <PlusCircle size={18} className="text-primary" />
              New Analysis
            </h3>
            <button className="text-text-secondary hover:text-white"><History size={18} /></button>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-2">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode.id as ChatMode)}
                className={cn(
                  "w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3",
                  activeMode === mode.id
                    ? "bg-primary/10 border-primary shadow-lg shadow-primary/5"
                    : "bg-muted/30 border-transparent hover:border-border hover:bg-muted/50"
                )}
              >
                <div className={cn("p-2 rounded-xl bg-muted shrink-0", activeMode === mode.id ? "text-primary" : mode.color)}>
                  <mode.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className={cn("text-sm font-bold", activeMode === mode.id ? "text-white" : "text-text-primary")}>{mode.name}</p>
                  <p className="text-[10px] text-text-secondary line-clamp-1 mt-0.5">{mode.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col glass rounded-3xl border border-border overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-card/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Bot size={24} />
            </div>
            <div>
              <p className="font-bold text-sm">BI Assistant</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                <span className="text-[10px] text-text-secondary uppercase font-bold tracking-wider">
                  Active Mode: {activeMode.replace('-', ' ')}
                </span>
              </div>
            </div>
          </div>
          <button className="p-2 text-text-secondary hover:text-white rounded-lg hover:bg-muted">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mb-6">
                <Bot size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">How can I help you today?</h3>
              <p className="text-text-secondary mb-8">
                I'm ready to analyze your company data in <span className="text-white font-medium">{activeMode.replace('-', ' ')}</span> mode.
              </p>
              <div className="grid grid-cols-1 gap-2 w-full">
                {(activeMode === 'idea-lab'
                  ? [
                    "I have an idea for a SaaS startup...",
                    "Evaluate this business model for scalability",
                    "What are the first 3 steps I should take?"
                  ]
                  : [
                    "Summarize this week's key metrics",
                    "Compare our growth with competitors",
                    "What if we double marketing spend?"
                  ]
                ).map((suggest, i) => (
                  <button
                    key={i}
                    onClick={() => { setInput(suggest); }}
                    className="text-left p-3 rounded-xl bg-muted border border-border text-sm hover:border-primary/50 hover:bg-muted/80 transition-all"
                  >
                    {suggest}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-1",
                  msg.role === 'user' ? "bg-muted" : "bg-primary text-white"
                )}>
                  {msg.role === 'user' ? <span className="text-xs font-bold">{user?.name[0]}</span> : <Bot size={16} />}
                </div>
                <div className={cn(
                  "p-4 rounded-2xl relative",
                  msg.role === 'user' ? "bg-primary text-white" : "bg-muted/50 border border-border"
                )}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  <p className={cn(
                    "text-[10px] mt-2",
                    msg.role === 'user' ? "text-primary-foreground/60" : "text-text-secondary"
                  )}>{msg.timestamp}</p>
                </div>
              </motion.div>
            ))
          )}
          {isTyping && (
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-primary text-white shrink-0 flex items-center justify-center mt-1">
                <Bot size={16} />
              </div>
              <div className="p-4 rounded-2xl bg-muted/50 border border-border flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-border bg-card/30">
          <div className="flex items-end gap-3 glass p-2 rounded-2xl border border-border focus-within:border-primary/50 transition-colors">
            <button className="p-2.5 text-text-secondary hover:text-white rounded-xl hover:bg-muted">
              <Paperclip size={20} />
            </button>
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder={`Ask anything in ${activeMode.replace('-', ' ')}...`}
              className="flex-1 bg-transparent border-none outline-none text-sm py-2.5 resize-none max-h-32"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2.5 bg-primary text-white rounded-xl disabled:opacity-50 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-[10px] text-text-secondary text-center mt-3 uppercase font-bold tracking-tighter">
            AI can make mistakes. Please verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
