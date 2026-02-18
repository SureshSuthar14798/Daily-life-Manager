
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Clock, 
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { SkeletonCard, SkeletonRow } from '../components/Loader';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
    tasks: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      // Calculate real stats from localStorage
      const transactions = JSON.parse(localStorage.getItem('dlm_finance') || '[]');
      const tasks = JSON.parse(localStorage.getItem('dlm_tasks') || '[]');
      
      const income = transactions.filter((t: any) => t.type === 'income').reduce((acc: number, t: any) => acc + t.amount, 0);
      const expense = transactions.filter((t: any) => t.type === 'expense').reduce((acc: number, t: any) => acc + t.amount, 0);
      const pendingTasks = tasks.filter((t: any) => !t.completed).length;

      setStats({
        balance: income - expense,
        income: income,
        expenses: expense,
        tasks: pendingTasks
      });
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-80 bg-white dark:bg-slate-900 rounded-[2rem] animate-pulse"></div>
          <div className="h-80 bg-white dark:bg-slate-900 rounded-[2rem] animate-pulse"></div>
        </div>
      </div>
    );
  }

  const chartData = [
    { name: 'Prev', income: stats.income * 0.8, expense: stats.expenses * 0.9 },
    { name: 'Current', income: stats.income, expense: stats.expenses },
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 md:space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black dark:text-white tracking-tight">System Status</h1>
          <p className="text-slate-500 text-sm mt-1">Metrics aggregated from all modules.</p>
        </div>
      </motion.div>

      {/* Dynamic Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Total Balance', value: `₹${stats.balance.toLocaleString('en-IN')}`, icon: Wallet, trend: 'Net', color: 'indigo' },
          { label: 'Gross Income', value: `₹${stats.income.toLocaleString('en-IN')}`, icon: TrendingUp, trend: 'Total', color: 'emerald' },
          { label: 'Total Expenses', value: `₹${stats.expenses.toLocaleString('en-IN')}`, icon: TrendingDown, trend: 'Total', color: 'rose' },
          { label: 'Open Tasks', value: stats.tasks.toString(), icon: Clock, trend: 'Active', color: 'amber' },
        ].map((stat, i) => (
          <motion.div 
            key={i} 
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm transition-all"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl bg-${stat.color}-100 dark:bg-${stat.color}-900/30 text-${stat.color}-600 dark:text-${stat.color}-400 transition-transform`}>
                <stat.icon size={22} />
              </div>
              <span className="text-[10px] px-2 py-1 rounded-full font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-500">
                {stat.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
              <p className="text-2xl font-black dark:text-white mt-3 leading-none truncate">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-black dark:text-white mb-8">Performance Comparison</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', backgroundColor: '#1e293b', color: '#fff' }} />
                <Area type="monotone" dataKey="income" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} strokeWidth={4} />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="transparent" strokeWidth={4} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex flex-col justify-center items-center text-center">
          <div className="w-40 h-40 rounded-full border-[10px] border-slate-50 dark:border-slate-800 flex flex-col items-center justify-center relative shadow-sm mb-6">
             <div className="absolute inset-0 rounded-full border-[10px] border-emerald-500 border-t-transparent -rotate-45"></div>
             <span className="text-4xl font-black dark:text-white">{stats.tasks}</span>
             <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Pending</span>
          </div>
          <h4 className="font-black dark:text-white text-lg">Task Completion</h4>
          <p className="text-slate-400 text-sm mt-2">You have {stats.tasks} tasks left for the week.</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
