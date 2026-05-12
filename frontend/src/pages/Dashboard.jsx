import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import KanbanView from '../components/KanbanView';
import AnalyticsView from '../components/AnalyticsView';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('list'); // list, kanban, analytics
  const [filterPriority, setFilterPriority] = useState('All');

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/tasks', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const progressPercent = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  // Apply basic filtering to List View
  const displayedTasks = filterPriority === 'All' 
    ? tasks 
    : tasks.filter(t => t.priority === filterPriority);

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-8">
          
          {/* Header & Stats */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                {activeTab === 'list' && 'List View'}
                {activeTab === 'kanban' && 'Kanban Board'}
                {activeTab === 'analytics' && 'Analytics Dashboard'}
              </h1>
              <p className="text-gray-500 text-sm mt-1">Manage your tasks, track metrics, and boost productivity.</p>
            </div>
            
            <div className="flex items-center gap-3">
              {activeTab === 'list' && (
                <select 
                  value={filterPriority} 
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              )}
              <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition flex items-center gap-2">
                <span className="text-xl leading-none">+</span> New Task
              </button>
            </div>
          </div>

          {/* Progress Bar Widget */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm">
              <span className="font-semibold text-gray-700">Overall Progress</span>
              <span className="font-bold text-indigo-600">{progressPercent}% Completed</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 max-w-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">✓</div>
              <h3 className="text-lg font-semibold text-gray-800">No tasks yet!</h3>
              <p className="text-gray-500 text-sm mt-1">Click the button above to create your first task.</p>
            </div>
          ) : (
            <div className="w-full">
              {activeTab === 'list' && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in duration-300">
                  {displayedTasks.map(task => (
                    <TaskCard key={task._id} task={task} onUpdate={fetchTasks} />
                  ))}
                  {displayedTasks.length === 0 && <div className="col-span-full text-center py-10 text-gray-500">No tasks match this filter.</div>}
                </div>
              )}
              {activeTab === 'kanban' && <KanbanView tasks={tasks} fetchTasks={fetchTasks} />}
              {activeTab === 'analytics' && <AnalyticsView tasks={tasks} />}
            </div>
          )}
        </main>
      </div>
      
      {isModalOpen && <TaskModal onClose={() => setIsModalOpen(false)} onRefresh={fetchTasks} />}
    </div>
  );
}