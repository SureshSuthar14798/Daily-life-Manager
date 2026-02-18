
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, Heart, Wind, Zap, Plus, Info, X, Clock, Dumbbell } from 'lucide-react';

interface Workout {
  id: string;
  type: string;
  duration: string;
  detail: string;
  cals: string;
  date: string;
}

const Health: React.FC = () => {
  const [weight, setWeight] = useState<number>(() => {
    const saved = localStorage.getItem('dlm_weight');
    return saved ? Number(saved) : 72;
  });
  const [height, setHeight] = useState<number>(() => {
    const saved = localStorage.getItem('dlm_height');
    return saved ? Number(saved) : 178;
  });

  const [workouts, setWorkouts] = useState<Workout[]>(() => {
    const saved = localStorage.getItem('dlm_workouts');
    return saved ? JSON.parse(saved) : [
      { id: '1', type: 'Running', duration: '45 min', detail: '5.2 km', cals: '320 kcal', date: 'Oct 24' }
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newWorkout, setNewWorkout] = useState({ type: 'Running', duration: '', detail: '', cals: '' });

  useEffect(() => {
    localStorage.setItem('dlm_weight', weight.toString());
    localStorage.setItem('dlm_height', height.toString());
    localStorage.setItem('dlm_workouts', JSON.stringify(workouts));
  }, [weight, height, workouts]);

  const calculateBMI = () => {
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-amber-500' };
    if (bmi < 25) return { label: 'Normal', color: 'text-emerald-500' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-orange-500' };
    return { label: 'Obese', color: 'text-rose-500' };
  };

  const logWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkout.duration) return;
    const workout: Workout = {
      ...newWorkout,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
    };
    setWorkouts([workout, ...workouts]);
    setIsModalOpen(false);
    setNewWorkout({ type: 'Running', duration: '', detail: '', cals: '' });
  };

  const bmiValue = parseFloat(calculateBMI());
  const category = getBMICategory(bmiValue);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-black dark:text-white tracking-tight">Health & Wellness</h1>
        <p className="text-slate-500 text-sm">Vitals monitoring and physical progression ledger.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* BMI Calculator */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
            <div className="w-52 h-52 rounded-full border-[14px] border-slate-50 dark:border-slate-800 flex flex-col items-center justify-center relative shadow-inner">
               <div className="absolute inset-0 rounded-full border-[14px] border-indigo-500 border-t-transparent -rotate-45 shadow-lg"></div>
               <span className="text-5xl font-black dark:text-white tracking-tighter">{bmiValue}</span>
               <span className={`text-xs font-black uppercase tracking-widest mt-2 ${category.color}`}>{category.label}</span>
            </div>
            
            <div className="mt-10 w-full space-y-8">
              <div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3 text-slate-400">
                  <span>Weight (kg)</span>
                  <span className="dark:text-white">{weight} kg</span>
                </div>
                <input 
                  type="range" min="30" max="200" step="1"
                  value={weight} 
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3 text-slate-400">
                  <span>Height (cm)</span>
                  <span className="dark:text-white">{height} cm</span>
                </div>
                <input 
                  type="range" min="100" max="250" step="1"
                  value={height} 
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Workouts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden min-h-[500px]">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-black dark:text-white">Workout History</h3>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-600"
              >
                <Plus size={16} />
                Log Session
              </button>
            </div>
            <div className="p-4">
              <AnimatePresence mode="popLayout">
                {workouts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-32 text-slate-300">
                    <Dumbbell size={48} className="opacity-10 mb-4" />
                    <p className="font-bold text-sm">No exercises logged yet.</p>
                  </div>
                ) : (
                  workouts.map((ex) => (
                    <motion.div 
                      key={ex.id}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="p-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-all rounded-3xl group"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-500 shadow-sm">
                           <Zap size={22} />
                        </div>
                        <div>
                          <h4 className="font-black text-sm dark:text-white">{ex.type}</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{ex.date} • {ex.duration}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black dark:text-white text-sm tracking-tight">{ex.detail}</p>
                        <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mt-1">{ex.cals}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* New Workout Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl p-8 border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black dark:text-white">Log Exercise</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={logWorkout} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Exercise Type</label>
                  <select 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                    value={newWorkout.type}
                    onChange={e => setNewWorkout({...newWorkout, type: e.target.value})}
                  >
                    <option value="Running">Running</option>
                    <option value="Cycling">Cycling</option>
                    <option value="Weightlifting">Weightlifting</option>
                    <option value="Swimming">Swimming</option>
                    <option value="Yoga">Yoga</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Duration</label>
                    <input 
                      type="text" required placeholder="e.g. 30 min"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                      value={newWorkout.duration}
                      onChange={e => setNewWorkout({...newWorkout, duration: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Calories</label>
                    <input 
                      type="text" required placeholder="e.g. 200 kcal"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                      value={newWorkout.cals}
                      onChange={e => setNewWorkout({...newWorkout, cals: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Details / Intensity</label>
                  <input 
                    type="text" required placeholder="e.g. 5km, High intensity"
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                    value={newWorkout.detail}
                    onChange={e => setNewWorkout({...newWorkout, detail: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all"
                >
                  Log Workout
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Health;
