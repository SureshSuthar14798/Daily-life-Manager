
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export type NotificationType = 'success' | 'error' | 'info';

interface NotificationProps {
  id: string;
  message: string;
  type: NotificationType;
  onClose: (id: string) => void;
}

const Notification: React.FC<NotificationProps> = ({ id, message, type, onClose }) => {
  const icons = {
    success: <CheckCircle className="text-emerald-500" size={20} />,
    error: <AlertCircle className="text-rose-500" size={20} />,
    info: <Info className="text-indigo-500" size={20} />,
  };

  const bgColors = {
    success: 'bg-white dark:bg-slate-900 border-emerald-100 dark:border-emerald-900/30',
    error: 'bg-white dark:bg-slate-900 border-rose-100 dark:border-rose-900/30',
    info: 'bg-white dark:bg-slate-900 border-indigo-100 dark:border-indigo-900/30',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.95 }}
      className={`flex items-center gap-4 p-4 pr-6 rounded-2xl border shadow-xl shadow-slate-200/50 dark:shadow-black/20 ${bgColors[type]} min-w-[300px] pointer-events-auto mb-3`}
    >
      <div className="flex-shrink-0">
        {icons[type]}
      </div>
      <p className="flex-1 text-sm font-bold dark:text-white leading-tight">
        {message}
      </p>
      <button 
        onClick={() => onClose(id)}
        className="text-slate-300 hover:text-slate-500 dark:hover:text-slate-100 transition-colors"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
};

export const NotificationContainer: React.FC<{ 
  notifications: Array<{ id: string, message: string, type: NotificationType }>;
  onClose: (id: string) => void;
}> = ({ notifications, onClose }) => (
  <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end pointer-events-none">
    <AnimatePresence mode="popLayout">
      {notifications.map((n) => (
        <Notification 
          key={n.id} 
          id={n.id} 
          message={n.message} 
          type={n.type} 
          onClose={onClose} 
        />
      ))}
    </AnimatePresence>
  </div>
);
