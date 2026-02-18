
import React from 'react';
import { motion } from 'framer-motion';

export const GlobalLoader: React.FC = () => (
  <div className="fixed inset-0 bg-white dark:bg-slate-950 z-[100] flex flex-col items-center justify-center">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ 
        scale: [0.8, 1.1, 1],
        opacity: 1,
        rotate: [0, 0, 360]
      }}
      transition={{ 
        duration: 1.5, 
        ease: "easeInOut",
        times: [0, 0.5, 1],
        repeat: Infinity,
        repeatDelay: 0.5
      }}
      className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/40 mb-6"
    >
      <span className="text-white font-black text-3xl">D</span>
    </motion.div>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="text-center"
    >
      <h2 className="text-xl font-black dark:text-white tracking-tight">DailyLife</h2>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.3em] mt-2">Initializing System</p>
    </motion.div>
  </div>
);

export const SkeletonCard: React.FC = () => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 animate-pulse">
    <div className="flex justify-between mb-4">
      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
      <div className="w-12 h-4 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
    </div>
    <div className="w-24 h-3 bg-slate-100 dark:bg-slate-800 rounded mb-2"></div>
    <div className="w-32 h-6 bg-slate-100 dark:bg-slate-800 rounded"></div>
  </div>
);

export const SkeletonRow: React.FC = () => (
  <div className="p-6 flex items-center justify-between animate-pulse">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
      <div>
        <div className="w-32 h-4 bg-slate-100 dark:bg-slate-800 rounded mb-2"></div>
        <div className="w-20 h-2 bg-slate-100 dark:bg-slate-800 rounded"></div>
      </div>
    </div>
    <div className="w-20 h-6 bg-slate-100 dark:bg-slate-800 rounded"></div>
  </div>
);
