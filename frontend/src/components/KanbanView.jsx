import React from 'react';
import axios from 'axios';
import { Clock, Loader2, CheckCircle2 } from 'lucide-react';

export default function KanbanView({ tasks, fetchTasks }) {
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDrop = async (e, newStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    
    // Find the task and prevent unnecessary updates
    const task = tasks.find(t => t._id === taskId);
    if (!task || task.status === newStatus) return;

    try {
      await axios.put(`http://localhost:5001/api/tasks/${taskId}`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      fetchTasks();
    } catch (err) {
      console.error('Failed to update task status during drag and drop', err);
    }
  };

  const allowDrop = (e) => {
    e.preventDefault();
  };

  const columns = [
    { title: 'Pending', status: 'Pending', icon: <Clock size={18} className="text-gray-500" />, color: 'bg-gray-100' },
    { title: 'In Progress', status: 'In Progress', icon: <Loader2 size={18} className="text-blue-500" />, color: 'bg-blue-50' },
    { title: 'Completed', status: 'Completed', icon: <CheckCircle2 size={18} className="text-emerald-500" />, color: 'bg-emerald-50' }
  ];

  const priorityColors = {
    High: 'bg-red-50 text-red-700 border-red-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start w-full">
      {columns.map(col => (
        <div 
          key={col.status}
          onDrop={(e) => handleDrop(e, col.status)}
          onDragOver={allowDrop}
          className={`flex-1 w-full min-h-[500px] rounded-2xl border border-gray-200 p-4 flex flex-col gap-4 ${col.color}`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-gray-200/60">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              {col.icon} {col.title}
            </h3>
            <span className="bg-white text-gray-600 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
              {tasks.filter(t => t.status === col.status).length}
            </span>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            {tasks.filter(t => t.status === col.status).map(task => (
              <div 
                key={task._id} 
                draggable
                onDragStart={(e) => handleDragStart(e, task._id)}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-grab active:cursor-grabbing hover:shadow-md transition opacity-100 hover:-translate-y-1 transform duration-200"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${priorityColors[task.priority]}`}>
                    {task.priority}
                  </span>
                  {task.category && (
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-semibold">
                      {task.category}
                    </span>
                  )}
                </div>
                <h4 className="font-semibold text-gray-800 text-sm mb-1">{task.title}</h4>
                <p className="text-gray-500 text-xs line-clamp-2 mb-3">{task.description}</p>
                <div className="text-[11px] text-gray-400 font-medium">
                  Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}
                </div>
              </div>
            ))}
            {tasks.filter(t => t.status === col.status).length === 0 && (
              <div className="text-center text-sm text-gray-400 font-medium py-10 border-2 border-dashed border-gray-200 rounded-xl">
                Drop tasks here
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}