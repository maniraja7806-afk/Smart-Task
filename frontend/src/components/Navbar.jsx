import { useNavigate } from 'react-router-dom';
import { LogOut, Bell, Search } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="h-16 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center bg-gray-50 rounded-lg px-3 py-1.5 w-64 border border-gray-100 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition">
        <Search size={16} className="text-gray-400 mr-2" />
        <input type="text" placeholder="Search tasks..." className="bg-transparent border-none outline-none text-sm w-full text-gray-700 placeholder-gray-400" />
      </div>
      
      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-indigo-600 transition relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
        </button>
        
        <div className="h-6 w-px bg-gray-200"></div>
        
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
            You
          </div>
          <button onClick={handleLogout} className="text-gray-500 hover:text-red-600 flex items-center gap-2 text-sm font-medium transition cursor-pointer">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}