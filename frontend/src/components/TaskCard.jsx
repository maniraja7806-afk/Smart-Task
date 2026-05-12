import axios from 'axios';
import { Trash2 } from 'lucide-react';

export default function TaskCard({ task, onUpdate }) {
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5001/api/tasks/${task._id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      onUpdate();
    } catch (err) {
      console.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (e) => {
    try {
      await axios.put(`http://localhost:5001/api/tasks/${task._id}`, 
        { status: e.target.value },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      onUpdate();
    } catch (err) {
      console.error('Failed to update status');
    }
  };

  const priorityColors = {
    High: 'bg-red-50 text-red-700 border-red-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition duration-200 group flex flex-col h-full">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg text-gray-900 leading-tight pr-4">{task.title}</h3>
        <button onClick={handleDelete} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-red-50 p-1.5 rounded-md">
          <Trash2 size={16} />
        </button>
      </div>
      <p className="text-gray-500 text-sm mb-5 line-clamp-3 flex-1">{task.description || 'No description provided.'}</p>
      
      <div className="flex items-center gap-2 mb-5">
        <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${priorityColors[task.priority]}`}>
          {task.priority} Priority
        </span>
        {task.category && (
          <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-semibold border border-indigo-100">
            {task.category}
          </span>
        )}
      </div>
      
      <div className="mt-auto border-t border-gray-100 pt-4 flex items-center justify-between">
        <div className="text-xs text-gray-500 font-medium tracking-wide">
          Due: <span className="text-gray-800">{task.deadline ? new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'None'}</span>
        </div>
        
        <select 
          value={task.status} 
          onChange={handleStatusChange}
          className={`text-xs font-bold rounded-lg px-2.5 py-1.5 border appearance-none outline-none cursor-pointer focus:ring-2 focus:ring-indigo-500
            ${task.status === 'Completed' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-gray-50 text-gray-700 border-gray-200'}
          `}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed ✓</option>
        </select>
      </div>
    </div>
  );
}