import { useState } from 'react';
import axios from 'axios';
import { Sparkles, X, Tag } from 'lucide-react';

export default function TaskModal({ onClose, onRefresh }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Work');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);

  // "Smart" AI mock functionality
  const suggestPriority = () => {
    const text = (title + " " + description).toLowerCase();
    if (text.includes('urgent') || text.includes('asap') || text.includes('today') || text.includes('important')) {
      setPriority('High');
    } else if (text.includes('someday') || text.includes('maybe') || text.includes('whenever')) {
      setPriority('Low');
    } else {
      setPriority('High'); // Default to high to show it did something
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5001/api/tasks', 
        { title, description, priority, category, deadline },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      onRefresh();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md relative animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-5 text-gray-800 flex items-center gap-2">
          New Task
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Task Title</label>
            <input type="text" required value={title} onChange={e => setTitle(e.target.value)} className="w-full border-gray-300 border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" placeholder="e.g. Design homepage overlay" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full border-gray-300 border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none" rows="3" placeholder="Add some details..."></textarea>
          </div>
          
          <div className="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
              <div className="relative">
                <Tag size={16} className="absolute left-3 top-3 text-gray-400" />
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border-gray-300 border rounded-lg p-2.5 pl-9 focus:ring-2 focus:ring-indigo-500 bg-white outline-none">
                  <option>Work</option>
                  <option>Personal</option>
                  <option>Health</option>
                  <option>Finance</option>
                  <option>Education</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Deadline</label>
              <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="w-full border-gray-300 border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none text-gray-600" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Priority</label>
            <div className="flex gap-2">
              <select value={priority} onChange={e => setPriority(e.target.value)} className="w-full border-gray-300 border rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 bg-white outline-none">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <button type="button" onClick={suggestPriority} className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:opacity-90 flex items-center justify-center p-2.5 shadow-sm transition" title="Smart Evaluate Priority">
                <Sparkles size={18} /> <span className="ml-2 text-sm font-medium pr-1">Suggest</span>
              </button>
            </div>
          </div>
          
          <div className="flex justify-end pt-4 border-t border-gray-100">
            <button type="button" onClick={onClose} className="px-4 py-2 font-medium text-gray-500 hover:text-gray-700 mr-2 transition">Cancel</button>
            <button type="submit" disabled={loading} className="bg-indigo-600 text-white font-medium px-5 py-2 rounded-lg hover:bg-indigo-700 shadow-md transition disabled:opacity-50">
              {loading ? 'Saving...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}