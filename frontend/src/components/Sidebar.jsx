import { useState } from 'react';
import { LayoutDashboard, CheckCircle, Settings, Target, Zap, BarChart2, ChevronLeft, ChevronRight, Users, KanbanSquare } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-64'} bg-slate-900 text-slate-300 flex flex-col h-screen overflow-y-auto transition-all duration-300 relative z-20`}>
      {/* Brand logo */}
      <div className={`px-6 py-6 flex items-center ${isCollapsed ? 'justify-center px-0' : 'gap-3'}`}>
        <div className="bg-indigo-500 p-2 rounded-lg shadow-lg shadow-indigo-500/30 flex-shrink-0">
          <Target size={20} className="text-white" />
        </div>
        {!isCollapsed && <span className="text-white font-bold text-lg tracking-wide whitespace-nowrap">SmartTask</span>}
      </div>

      <button onClick={() => setIsCollapsed(!isCollapsed)} className="absolute top-7 -right-3 bg-slate-800 border border-slate-700 rounded-full p-1 text-slate-400 hover:text-white hover:bg-slate-700 transition">
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Nav links */}
      <div className="mt-4 flex-1">
        {!isCollapsed && <p className="px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Views</p>}
        <nav className="space-y-1">
          <button onClick={() => setActiveTab('list')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} ${activeTab === 'list' ? 'bg-indigo-500/10 text-indigo-400 border-r-2 border-indigo-500' : 'hover:bg-slate-800 transition'}`}>
            <LayoutDashboard size={isCollapsed ? 22 : 18} />
            {!isCollapsed && <span className="font-medium text-sm">List View</span>}
          </button>
          <button onClick={() => setActiveTab('kanban')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} ${activeTab === 'kanban' ? 'bg-indigo-500/10 text-indigo-400 border-r-2 border-indigo-500' : 'hover:bg-slate-800 transition'}`}>
            <KanbanSquare size={isCollapsed ? 22 : 18} />
            {!isCollapsed && <span className="font-medium text-sm">Kanban Board</span>}
          </button>
          <button onClick={() => setActiveTab('analytics')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} ${activeTab === 'analytics' ? 'bg-indigo-500/10 text-indigo-400 border-r-2 border-indigo-500' : 'hover:bg-slate-800 transition'}`}>
            <BarChart2 size={isCollapsed ? 22 : 18} />
            {!isCollapsed && <span className="font-medium text-sm">Analytics</span>}
          </button>
        </nav>

        {!isCollapsed && <p className="px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-8">Workspace</p>}
        <nav className="space-y-1">
          <button onClick={() => setActiveTab('list')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} hover:bg-slate-800 hover:text-white transition`}>
            <CheckCircle size={isCollapsed ? 22 : 18} />
            {!isCollapsed && <span className="font-medium text-sm">My Tasks</span>}
          </button>
          <button onClick={() => alert('Team Collaboration is a PRO feature coming soon!')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} hover:bg-slate-800 hover:text-white transition`}>
            <Users size={isCollapsed ? 22 : 18} />
            {!isCollapsed && <span className="font-medium text-sm">Team Collaboration</span>}
          </button>
          <button onClick={() => alert('AI Scheduling is a PRO feature coming soon!')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} hover:bg-slate-800 hover:text-white transition relative`}>
            <Zap size={isCollapsed ? 22 : 18} />
            {!isCollapsed && (
              <>
                <span className="font-medium text-sm">AI Scheduling</span>
                <span className="ml-auto bg-indigo-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">PRO</span>
              </>
            )}
          </button>
          <button onClick={() => alert('Settings panel coming soon!')} className={`w-full flex items-center ${isCollapsed ? 'justify-center py-4' : 'gap-3 px-6 py-3'} hover:bg-slate-800 hover:text-white transition`}>
            <Settings size={isCollapsed ? 22 : 18} />
            {!isCollapsed && <span className="font-medium text-sm">Settings</span>}
          </button>
        </nav>
      </div>

      {/* Tip Box */}
      {!isCollapsed && (
        <div className="p-6">
          <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-bl-full opacity-20 group-hover:scale-125 transition-transform duration-300"></div>
            <p className="text-xs font-semibold text-white mb-1"><span role="img" aria-label="lightbulb">💡</span> Daily Tip</p>
            <p className="text-xs text-slate-400 leading-relaxed">Based on your habits, you complete most tasks before 12 PM. Try scheduling High priority work then!</p>
          </div>
        </div>
      )}
    </div>
  );
}