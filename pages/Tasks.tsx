
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CheckCircle2, Circle, Clock, AlertTriangle, MoreVertical, X, Trash2 } from 'lucide-react';
import { useNotification } from '../App';

interface Task {
  id: string;
  title: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  due: string;
  completed: boolean;
  category: string;
}

const Tasks: React.FC = () => {
  const { notify } = useNotification();
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('dlm_tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'Complete financial report', priority: 'HIGH', due: 'Today', completed: false, category: 'Work' },
      { id: '2', title: 'Plan weekend trip', priority: 'LOW', due: 'Friday', completed: true, category: 'Personal' }
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [newTask, setNewTask] = useState({ title: '', priority: 'MEDIUM' as const, due: 'Today', category: 'Personal' });

  useEffect(() => {
    localStorage.setItem('dlm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    if (task) {
      notify(task.completed ? 'Task reopened' : 'Task completed!', 'success');
    }
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    notify('Task deleted', 'info');
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      completed: false
    };
    setTasks([task, ...tasks]);
    setIsModalOpen(false);
    setNewTask({ title: '', priority: 'MEDIUM', due: 'Today', category: 'Personal' });
    notify('Task added successfully', 'success');
  };

  const filteredTasks = tasks.filter(t => filter === 'All' || t.category === filter);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black dark:text-white">Task Management</h1>
          <p className="text-slate-500 text-sm">Organize your flow and crush your goals.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-5 py-3 rounded-2xl flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 font-bold text-sm"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'To Do', count: tasks.filter(t => !t.completed).length, color: 'indigo' },
          { label: 'Done', count: tasks.filter(t => t.completed).length, color: 'emerald' },
          { label: 'Urgent', count: tasks.filter(t => t.priority === 'HIGH' && !t.completed).length, color: 'rose' },
        ].map((c, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">{c.label}</span>
            <span className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm ${
              c.color === 'indigo' ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' :
              c.color === 'emerald' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' :
              'bg-rose-100 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400'
            }`}>
              {c.count}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex gap-6">
            {['All', 'Personal', 'Work'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs font-black uppercase tracking-widest pb-1 transition-all border-b-2 ${
                  filter === cat ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="p-2 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <CheckCircle2 size={48} className="mb-4 opacity-20" />
                <p className="font-bold text-sm">No tasks found in this category.</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <motion.div 
                  key={task.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all group ${task.completed ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleTask(task.id)} className="transition-transform active:scale-90">
                      {task.completed ? <CheckCircle2 className="text-emerald-500" size={26} /> : <Circle className="text-slate-300 dark:text-slate-700" size={26} />}
                    </button>
                    <div>
                      <h4 className={`font-bold text-sm dark:text-white ${task.completed ? 'line-through' : ''}`}>{task.title}</h4>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          <Clock size={12} />
                          {task.due}
                        </span>
                        <span className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${
                          task.priority === 'HIGH' ? 'text-rose-500' : task.priority === 'MEDIUM' ? 'text-amber-500' : 'text-indigo-400'
                        }`}>
                          <AlertTriangle size={10} />
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="p-2.5 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/20"
                  >
                    <Trash2 size={18} />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* New Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black dark:text-white">Create New Task</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
                </div>
                <form onSubmit={addTask} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Task Title</label>
                    <input 
                      autoFocus
                      type="text"
                      placeholder="What needs to be done?"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white focus:ring-2 focus:ring-indigo-500"
                      value={newTask.title}
                      onChange={e => setNewTask({...newTask, title: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Priority</label>
                      <select 
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-4 font-bold dark:text-white"
                        value={newTask.priority}
                        onChange={e => setNewTask({...newTask, priority: e.target.value as any})}
                      >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Category</label>
                      <select 
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-4 font-bold dark:text-white"
                        value={newTask.category}
                        onChange={e => setNewTask({...newTask, category: e.target.value})}
                      >
                        <option value="Personal">Personal</option>
                        <option value="Work">Work</option>
                      </select>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20"
                  >
                    Add Task
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tasks;
