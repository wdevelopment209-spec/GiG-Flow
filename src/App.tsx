import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Search, 
  Filter, 
  ChevronRight, 
  FileText, 
  Settings,
  ShieldAlert,
  Zap,
  ArrowUpRight,
  Menu,
  X,
  User,
  Calendar,
  BarChart3,
  History,
  Lock,
  Palette,
  Bell,
  Database,
  Terminal,
  ArrowLeft,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

interface Ticket {
  id: number;
  client: string;
  title: string;
  priority: string;
  status: string;
  assignedTo: string;
  createdDate: string;
  dueDate: string;
  description: string;
  overview: string;
  requirements: string[];
  workPerformed: string[];
  skills: string[];
}

interface Risk {
  id: string;
  category: string;
  title: string;
  severity: string;
  probability: number;
  impact: string;
  mitigation: string;
  owner: string;
  evolution: { date: string; status: string; note: string }[];
}

interface Optimization {
  id: number;
  category: string;
  title: string;
  progress: number;
  description: string;
}

interface Stats {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
}

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [risks, setRisks] = useState<Risk[]>([]);
  const [optimizations, setOptimizations] = useState<Optimization[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [priorityFilter, setPriorityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const query = new URLSearchParams({
      page: String(page),
      search: searchQuery,
      priority: priorityFilter,
      status: statusFilter
    });

    fetch(`/api/tickets?${query}`)
      .then(res => res.json())
      .then(data => {
        setTickets(data.data);
        setTotalPages(data.totalPages);
      });
    
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data));

    fetch('/api/risks')
      .then(res => res.json())
      .then(data => setRisks(data));

    fetch('/api/optimizations')
      .then(res => res.json())
      .then(data => setOptimizations(data));
  }, [page, searchQuery, priorityFilter, statusFilter]);

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard label="Total Tickets" value={stats?.total || 0} icon={<FileText className="text-blue-500" />} color="bg-blue-50" />
              <StatCard label="Completed" value={stats?.completed || 0} icon={<CheckCircle2 className="text-emerald-500" />} color="bg-emerald-50" />
              <StatCard label="Pending" value={stats?.pending || 0} icon={<Clock className="text-amber-500" />} color="bg-amber-50" />
              <StatCard label="High Priority" value={stats?.highPriority || 0} icon={<AlertTriangle className="text-rose-500" />} color="bg-rose-50" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
                  <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                    Recent Activity
                    <span className="text-xs font-mono bg-zinc-100 px-2 py-0.5 rounded-full text-zinc-500">Live</span>
                  </h2>
                  <div className="space-y-4">
                    {tickets.slice(0, 5).map(ticket => (
                      <div key={ticket.id} className="flex items-center justify-between p-3 hover:bg-zinc-50 rounded-xl transition-colors cursor-pointer group" onClick={() => { setSelectedTicket(ticket); setActiveTab('Tickets'); }}>
                        <div className="flex items-center gap-4">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(ticket.status)}`} />
                          <div>
                            <p className="font-semibold text-sm group-hover:text-blue-600 transition-colors">{ticket.title}</p>
                            <p className="text-xs text-zinc-400">{ticket.client} • {ticket.dueDate}</p>
                          </div>
                        </div>
                        <ChevronRight size={16} className="text-zinc-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-zinc-900 rounded-3xl p-6 text-white overflow-hidden relative group cursor-pointer" onClick={() => setActiveTab('Risks & QA')}>
                  <div className="relative z-10">
                    <h3 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
                      <ShieldAlert className="text-amber-400" size={20} />
                      Risk Overview
                    </h3>
                    <div className="space-y-4">
                      {risks.map(risk => (
                        <div key={risk.id} className="flex items-center justify-between">
                          <span className="text-xs text-zinc-400">{risk.title}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${getSeverityColor(risk.severity)}`}>{risk.severity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors" />
                </div>

                <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm cursor-pointer hover:border-zinc-300 transition-all" onClick={() => setActiveTab('Optimization')}>
                  <h3 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
                    <Zap className="text-blue-500" size={20} />
                    Optimization
                  </h3>
                  <div className="space-y-4">
                    {optimizations.slice(0, 2).map(opt => (
                      <div key={opt.id}>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-zinc-500">{opt.title}</span>
                          <span className="font-bold">{opt.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${opt.progress}%` }}
                            className="h-full bg-blue-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Tickets':
        return (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4 items-center justify-between bg-white p-4 border border-zinc-200 rounded-2xl shadow-sm">
              <div className="flex gap-3">
                <select 
                  className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                >
                  <option value="">All Priorities</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
                <select 
                  className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Statuses</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="QA">QA</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                  className="p-2 hover:bg-zinc-100 rounded-lg disabled:opacity-30 transition-colors"
                >
                  <ArrowLeft size={18} />
                </button>
                <span className="text-sm font-medium text-zinc-500">Page {page} of {totalPages}</span>
                <button 
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                  className="p-2 hover:bg-zinc-100 rounded-lg disabled:opacity-30 transition-colors"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-3">
                {tickets.map(ticket => (
                  <motion.div 
                    key={ticket.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`p-5 bg-white border border-zinc-200 rounded-2xl cursor-pointer hover:shadow-md hover:border-zinc-300 transition-all group ${selectedTicket?.id === ticket.id ? 'ring-2 ring-blue-500 border-transparent' : ''}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-zinc-400">#{ticket.id}</span>
                        <h3 className="font-semibold text-lg group-hover:text-blue-600 transition-colors">{ticket.title}</h3>
                      </div>
                      <PriorityBadge priority={ticket.priority} />
                    </div>
                    <div className="flex items-center justify-between text-sm text-zinc-500">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5"><User size={14} /> {ticket.assignedTo}</span>
                        <span className="flex items-center gap-1.5"><Calendar size={14} /> {ticket.dueDate}</span>
                        <span className={`flex items-center gap-1.5 font-medium ${getStatusTextColor(ticket.status)}`}>
                          <CheckCircle2 size={14} /> {ticket.status}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="relative">
                <AnimatePresence mode="wait">
                  {selectedTicket ? (
                    <motion.div 
                      key={selectedTicket.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="bg-white border border-zinc-200 rounded-3xl p-6 sticky top-8 shadow-xl"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-1">Ticket Details</span>
                          <h2 className="font-display text-2xl font-bold leading-tight">{selectedTicket.title}</h2>
                        </div>
                        <button onClick={() => setSelectedTicket(null)} className="p-1 hover:bg-zinc-100 rounded-full transition-colors">
                          <X size={20} />
                        </button>
                      </div>

                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100">
                            <p className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Status</p>
                            <p className={`text-sm font-bold ${getStatusTextColor(selectedTicket.status)}`}>{selectedTicket.status}</p>
                          </div>
                          <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100">
                            <p className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Priority</p>
                            <p className="text-sm font-bold text-zinc-900">{selectedTicket.priority}</p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Description</h4>
                          <p className="text-zinc-600 text-sm leading-relaxed">{selectedTicket.description}</p>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Requirements</h4>
                          <ul className="space-y-2">
                            {selectedTicket.requirements.map((req, i) => (
                              <li key={i} className="text-sm flex items-start gap-2 text-zinc-700">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-6 border-t border-zinc-100 flex gap-3">
                          <button className="flex-1 py-3 bg-black text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors shadow-lg shadow-black/10">
                            Edit Ticket
                          </button>
                          <button className="p-3 bg-zinc-100 text-zinc-600 rounded-xl hover:bg-zinc-200 transition-colors">
                            <History size={20} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="bg-zinc-100 border-2 border-dashed border-zinc-200 rounded-3xl p-12 text-center flex flex-col items-center justify-center h-[400px]">
                      <FileText className="text-zinc-300 mb-4" size={48} />
                      <p className="text-zinc-400 font-medium">Select a ticket to view details</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        );
      case 'Risks & QA':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
                <h2 className="font-display text-2xl font-bold mb-8 flex items-center gap-3 text-zinc-900">
                  <ShieldAlert className="text-rose-500" />
                  Risk Matrix
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {risks.map(risk => (
                    <motion.div 
                      key={risk.id}
                      whileHover={{ y: -4 }}
                      onClick={() => setSelectedRisk(risk)}
                      className={`p-6 border rounded-2xl cursor-pointer transition-all ${selectedRisk?.id === risk.id ? 'bg-zinc-900 text-white border-zinc-900 shadow-xl' : 'bg-zinc-50 border-zinc-200 hover:bg-white hover:border-zinc-300'}`}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${getSeverityColor(risk.severity)}`}>{risk.severity}</span>
                        <span className="text-xs font-mono opacity-50">{risk.id}</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2">{risk.title}</h3>
                      <p className={`text-xs mb-4 line-clamp-2 ${selectedRisk?.id === risk.id ? 'text-zinc-400' : 'text-zinc-500'}`}>{risk.mitigation}</p>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><User size={12} /> {risk.owner}</span>
                        <span className="flex items-center gap-1.5"><BarChart3 size={12} /> {risk.probability}% Prob.</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
                <h2 className="font-display text-xl font-bold mb-8 flex items-center gap-3 text-zinc-900">
                  <History className="text-blue-500" />
                  Risk Evolution Timeline
                </h2>
                <div className="relative pl-8 border-l-2 border-zinc-100 space-y-12">
                  {risks.flatMap(r => r.evolution.map(e => ({ ...e, riskTitle: r.title, riskId: r.id }))).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((evt, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-white border-4 border-blue-500" />
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-mono text-zinc-400">{evt.date}</span>
                        <span className="text-[10px] font-bold bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded uppercase">{evt.status}</span>
                      </div>
                      <h4 className="font-bold text-sm text-zinc-900 mb-1">{evt.riskTitle}</h4>
                      <p className="text-sm text-zinc-500">{evt.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <AnimatePresence mode="wait">
                {selectedRisk ? (
                  <motion.div 
                    key={selectedRisk.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-zinc-900 text-white rounded-3xl p-8 sticky top-8 shadow-2xl overflow-hidden"
                  >
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-8">
                        <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">Detailed Analysis</span>
                        <button onClick={() => setSelectedRisk(null)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
                          <X size={20} />
                        </button>
                      </div>
                      <h2 className="font-display text-2xl font-bold mb-6">{selectedRisk.title}</h2>
                      
                      <div className="space-y-8">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                            <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Impact</p>
                            <p className="text-sm font-bold text-rose-400">{selectedRisk.impact}</p>
                          </div>
                          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                            <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Probability</p>
                            <p className="text-sm font-bold text-amber-400">{selectedRisk.probability}%</p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Mitigation Strategy</h4>
                          <p className="text-zinc-300 text-sm leading-relaxed">{selectedRisk.mitigation}</p>
                        </div>

                        <div className="pt-6 border-t border-white/10">
                          <p className="text-xs text-zinc-500 mb-2">Assigned Owner</p>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm">
                              {selectedRisk.owner.charAt(0)}
                            </div>
                            <div>
                              <p className="font-bold text-sm">{selectedRisk.owner}</p>
                              <p className="text-xs text-zinc-500">Lead Engineer</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
                  </motion.div>
                ) : (
                  <div className="bg-zinc-100 border-2 border-dashed border-zinc-200 rounded-3xl p-12 text-center flex flex-col items-center justify-center h-[400px]">
                    <ShieldAlert className="text-zinc-300 mb-4" size={48} />
                    <p className="text-zinc-400 font-medium">Select a risk to view analysis</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      case 'Optimization':
        return (
          <div className="max-w-5xl space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {optimizations.map(opt => (
                <motion.div 
                  key={opt.id}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 rounded-2xl ${getOptColor(opt.category)}`}>
                      {getOptIcon(opt.category)}
                    </div>
                    <span className="text-xs font-mono text-zinc-400 uppercase">{opt.category}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">{opt.title}</h3>
                  <p className="text-zinc-500 text-sm mb-8 leading-relaxed">{opt.description}</p>
                  
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-2">
                      <span className="text-zinc-400 uppercase tracking-widest">Implementation Progress</span>
                      <span className="text-blue-600">{opt.progress}%</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${opt.progress}%` }}
                        className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <section className="bg-zinc-900 text-white rounded-3xl p-10 relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
                <div className="flex-1">
                  <h2 className="font-display text-3xl font-bold mb-4">Scalability Roadmap</h2>
                  <p className="text-zinc-400 mb-8 leading-relaxed">Our long-term strategy focuses on transitioning from manual PDF engineering to an automated, programmatic generation pipeline using Gemini Vision-AI.</p>
                  <div className="flex gap-4">
                    <button className="px-6 py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-colors">View Full Roadmap</button>
                    <button className="px-6 py-3 bg-white/10 rounded-xl font-bold hover:bg-white/20 transition-colors">Technical Docs</button>
                  </div>
                </div>
                <div className="w-full md:w-64 aspect-square bg-white/5 rounded-3xl border border-white/10 p-6 flex flex-col justify-center items-center text-center">
                  <BarChart3 size={48} className="text-blue-400 mb-4" />
                  <p className="text-2xl font-bold">92%</p>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">System Efficiency</p>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]" />
            </section>
          </div>
        );
      case 'Settings':
        return (
          <div className="max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <section className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
                <h2 className="font-display text-xl font-bold mb-8 flex items-center gap-3">
                  <User className="text-zinc-400" />
                  User Role Management
                </h2>
                <div className="space-y-4">
                  <UserRoleItem name="Subhan Babar" role="Admin" email="subhan@gigflow.io" />
                  <UserRoleItem name="Aniqagulfam35" role="QA Reviewer" email="aniqa@gigflow.io" />
                  <UserRoleItem name="Abdul Saboor" role="Engineer" email="abdul@gigflow.io" />
                </div>
              </section>

              <section className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
                <h2 className="font-display text-xl font-bold mb-8 flex items-center gap-3">
                  <Palette className="text-zinc-400" />
                  Appearance & Theme
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  <ThemeOption label="Light" active />
                  <ThemeOption label="Dark" />
                  <ThemeOption label="System" />
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <section className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-sm">
                  <Bell size={16} /> Notifications
                </h3>
                <div className="space-y-4">
                  <Toggle label="Ticket Escalations" active />
                  <Toggle label="QA Status Changes" active />
                  <Toggle label="Security Alerts" />
                </div>
              </section>

              <section className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-sm">
                  <Database size={16} /> API Config
                </h3>
                <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100 mb-4">
                  <p className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Endpoint URL</p>
                  <p className="text-xs font-mono text-zinc-600 truncate">https://api.gigflow.io/v1</p>
                </div>
                <button className="w-full py-2 bg-zinc-900 text-white rounded-lg text-xs font-bold">Regenerate Key</button>
              </section>

              <section className="bg-zinc-50 border border-zinc-200 rounded-3xl p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-sm">
                  <Terminal size={16} /> Audit Logs
                </h3>
                <div className="space-y-3">
                  <LogItem text="Subhan updated Ticket #75" time="2m ago" />
                  <LogItem text="New risk identified R-103" time="1h ago" />
                  <LogItem text="System backup completed" time="4h ago" />
                </div>
              </section>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 transition-all duration-300 ${isSidebarOpen ? 'w-72' : 'w-24'} flex flex-col z-30 shadow-sm`}>
        <div className="p-8 flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-slate-200">
            <Zap className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <div className="overflow-hidden whitespace-nowrap">
              <span className="font-display font-black text-2xl tracking-tighter block">GigFlow</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise v2.0</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          <NavItem icon={<LayoutDashboard size={22} />} label="Dashboard" active={activeTab === 'Dashboard'} isOpen={isSidebarOpen} onClick={() => setActiveTab('Dashboard')} />
          <NavItem icon={<FileText size={22} />} label="Tickets" active={activeTab === 'Tickets'} isOpen={isSidebarOpen} onClick={() => { setActiveTab('Tickets'); setPage(1); }} />
          <NavItem icon={<ShieldAlert size={22} />} label="Risks & QA" active={activeTab === 'Risks & QA'} isOpen={isSidebarOpen} onClick={() => setActiveTab('Risks & QA')} />
          <NavItem icon={<Zap size={22} />} label="Optimization" active={activeTab === 'Optimization'} isOpen={isSidebarOpen} onClick={() => setActiveTab('Optimization')} />
          <NavItem icon={<Settings size={22} />} label="Settings" active={activeTab === 'Settings'} isOpen={isSidebarOpen} onClick={() => setActiveTab('Settings')} />
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className={`bg-slate-50 rounded-2xl p-4 flex items-center gap-3 ${!isSidebarOpen && 'justify-center'}`}>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white shadow-md">SB</div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-bold truncate">Subhan Babar</p>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Administrator</p>
              </div>
            )}
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full mt-4 flex items-center justify-center p-3 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10 relative scroll-smooth">
        <header className="mb-10 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">
              <div className="w-1 h-1 rounded-full bg-blue-500" />
              System Overview
            </div>
            <h1 className="font-display text-5xl font-black text-slate-900 tracking-tight">{activeTab}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Last Sync</p>
              <p className="text-sm font-mono font-medium text-slate-600">{new Date().toLocaleTimeString()}</p>
            </div>
            <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
              <Bell size={20} className="text-slate-400" />
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false, isOpen = true, onClick }: { icon: React.ReactNode, label: string, active?: boolean, isOpen?: boolean, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200 ${active ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}
    >
      <div className={`${active ? 'text-blue-400' : 'text-slate-400'}`}>{icon}</div>
      {isOpen && <span className="font-bold text-sm tracking-tight">{label}</span>}
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string, value: number | string, icon: React.ReactNode, color: string }) {
  return (
    <div className="bg-white border border-slate-200 p-8 rounded-[2rem] hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-2xl ${color} shadow-inner`}>{icon}</div>
        <ArrowUpRight className="text-slate-200 group-hover:text-slate-400 transition-colors" size={20} />
      </div>
      <div className="text-4xl font-black text-slate-900 mb-1 tracking-tighter">{value}</div>
      <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{label}</div>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors = {
    Critical: 'bg-rose-500 text-white border-rose-600 shadow-rose-100',
    High: 'bg-orange-500 text-white border-orange-600 shadow-orange-100',
    Medium: 'bg-blue-500 text-white border-blue-600 shadow-blue-100',
    Low: 'bg-slate-500 text-white border-slate-600 shadow-slate-100',
  };
  return (
    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border shadow-lg ${colors[priority as keyof typeof colors]}`}>
      {priority}
    </span>
  );
}

function RiskItem({ label }: { label: string }) {
  return (
    <li className="text-xs flex items-center gap-3 text-zinc-400 group-hover:text-white transition-colors">
      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
      {label}
    </li>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'Open': return 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]';
    case 'In Progress': return 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]';
    case 'QA': return 'bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.5)]';
    case 'Closed': return 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]';
    default: return 'bg-slate-300';
  }
}

function getStatusTextColor(status: string) {
  switch (status) {
    case 'Open': return 'text-blue-600';
    case 'In Progress': return 'text-amber-600';
    case 'QA': return 'text-purple-600';
    case 'Closed': return 'text-emerald-600';
    default: return 'text-slate-600';
  }
}

function getSeverityColor(severity: string) {
  switch (severity) {
    case 'Critical': return 'bg-rose-500/20 text-rose-500';
    case 'High': return 'bg-orange-500/20 text-orange-500';
    case 'Medium': return 'bg-blue-500/20 text-blue-500';
    default: return 'bg-slate-500/20 text-slate-400';
  }
}

function getOptColor(cat: string) {
  switch (cat) {
    case 'Performance': return 'bg-blue-50 text-blue-600';
    case 'Scalability': return 'bg-purple-50 text-purple-600';
    case 'UI/UX': return 'bg-rose-50 text-rose-600';
    case 'Database': return 'bg-emerald-50 text-emerald-600';
    default: return 'bg-zinc-50 text-zinc-600';
  }
}

function getOptIcon(cat: string) {
  switch (cat) {
    case 'Performance': return <Zap size={20} />;
    case 'Scalability': return <BarChart3 size={20} />;
    case 'UI/UX': return <Palette size={20} />;
    case 'Database': return <Database size={20} />;
    default: return <Settings size={20} />;
  }
}

function UserRoleItem({ name, role, email }: { name: string, role: string, email: string }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">{name.charAt(0)}</div>
        <div>
          <p className="text-sm font-bold">{name}</p>
          <p className="text-[10px] text-slate-400">{email}</p>
        </div>
      </div>
      <span className="text-[10px] font-bold bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">{role}</span>
    </div>
  );
}

function ThemeOption({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className={`p-4 rounded-2xl border-2 text-center cursor-pointer transition-all ${active ? 'border-slate-900 bg-slate-900 text-white shadow-lg' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'}`}>
      <p className="text-xs font-bold uppercase tracking-widest">{label}</p>
    </div>
  );
}

function Toggle({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-slate-600">{label}</span>
      <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${active ? 'bg-blue-500' : 'bg-slate-200'}`}>
        <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${active ? 'right-1' : 'left-1'}`} />
      </div>
    </div>
  );
}

function LogItem({ text, time }: { text: string, time: string }) {
  return (
    <div className="flex justify-between items-center text-[11px]">
      <span className="text-slate-600 font-medium">{text}</span>
      <span className="text-slate-400">{time}</span>
    </div>
  );
}
