
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Calculator, 
  Search, 
  TrendingUp,
  X,
  ArrowDownCircle,
  ArrowUpCircle
} from 'lucide-react';
import { useNotification } from '../App';

interface Transaction {
  id: string;
  name: string;
  type: 'income' | 'expense';
  amount: number;
  date: string;
  category: string;
}

const Finance: React.FC = () => {
  const { notify } = useNotification();
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('dlm_finance');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Freelance Payout', type: 'income', amount: 32000, date: 'Oct 24, 2023', category: 'Work' },
      { id: '2', name: 'Mobile Purchase', type: 'expense', amount: 12999, date: 'Oct 23, 2023', category: 'Tech' }
    ];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newTx, setNewTx] = useState({ name: '', type: 'expense' as const, amount: '', category: 'General' });

  // EMI Calculator State
  const [loanAmount, setLoanAmount] = useState<number>(50000);
  const [interestRate, setInterestRate] = useState<number>(7.5);
  const [tenure, setTenure] = useState<number>(60);

  useEffect(() => {
    localStorage.setItem('dlm_finance', JSON.stringify(transactions));
  }, [transactions]);

  const calculateEMI = () => {
    const r = interestRate / 12 / 100;
    const emi = (loanAmount * r * Math.pow(1 + r, tenure)) / (Math.pow(1 + r, tenure) - 1);
    return isNaN(emi) ? "0" : emi.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  };

  const totalInterest = () => {
    const r = interestRate / 12 / 100;
    const emi = (loanAmount * r * Math.pow(1 + r, tenure)) / (Math.pow(1 + r, tenure) - 1);
    const total = isNaN(emi) ? 0 : (emi * tenure) - loanAmount;
    return total.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  };

  const handleAddTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTx.name || !newTx.amount) return;
    const tx: Transaction = {
      id: Date.now().toString(),
      name: newTx.name,
      type: newTx.type,
      amount: parseFloat(newTx.amount),
      date: new Date().toLocaleDateString('en-IN', { month: 'short', day: '2-digit', year: 'numeric' }),
      category: newTx.category
    };
    setTransactions([tx, ...transactions]);
    setIsModalOpen(false);
    setNewTx({ name: '', type: 'expense', amount: '', category: 'General' });
    notify('Entry recorded successfully', 'success');
  };

  const deleteTx = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
    notify('Entry removed from ledger', 'info');
  };

  const filteredTx = transactions.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalBalance = transactions.reduce((acc, curr) => 
    curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 0
  );

  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black dark:text-white leading-tight">Financial Hub</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time ledger and balance: <span className="font-bold text-indigo-600">₹{totalBalance.toLocaleString('en-IN')}</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Left Column: Calculator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-4 space-y-6"
        >
          <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-500/30 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                    <Calculator size={24} className="text-white" />
                </div>
                <div>
                    <h3 className="text-xl font-black">EMI Engine</h3>
                    <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest">Loan Simulation</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-3 text-indigo-100">
                    <span>Principal</span>
                    <span>₹{loanAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <input 
                    type="range" min="1000" max="1000000" step="1000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-2 bg-indigo-400/50 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-3 text-indigo-100">
                    <span>Interest</span>
                    <span>{interestRate}%</span>
                  </div>
                  <input 
                    type="range" min="1" max="25" step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full h-2 bg-indigo-400/50 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-3 text-indigo-100">
                    <span>Tenure</span>
                    <span>{tenure} Months</span>
                  </div>
                  <input 
                    type="range" min="6" max="360" step="6"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full h-2 bg-indigo-400/50 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-indigo-200 font-black uppercase tracking-widest mb-2 opacity-70">Monthly EMI</p>
                  <p className="text-3xl font-black">₹{calculateEMI()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-indigo-200 font-black uppercase tracking-widest mb-2 opacity-70">Total Interest</p>
                  <p className="text-3xl font-black">₹{totalInterest()}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Transactions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 space-y-6"
        >
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col">
            <div className="p-6 md:p-8 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text"
                  placeholder="Search ledger..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full sm:w-72 pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-xs font-black uppercase tracking-widest focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-slate-900 dark:bg-indigo-600 text-white px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-slate-900/10"
              >
                <Plus size={18} className="inline mr-2" />
                Add Entry
              </button>
            </div>

            <div className="flex-1 overflow-x-auto min-h-[400px]">
              <AnimatePresence mode="popLayout">
                {filteredTx.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-32 text-slate-400">
                    <TrendingUp size={48} className="mb-4 opacity-10" />
                    <p className="font-bold text-sm">No transactions found.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-50 dark:divide-slate-800">
                    {filteredTx.map((tx) => (
                      <motion.div 
                        key={tx.id}
                        layout
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="p-6 md:px-8 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group cursor-pointer"
                      >
                        <div className="flex items-center gap-5">
                          <div className={`p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {tx.type === 'income' ? <ArrowUpCircle size={22} /> : <ArrowDownCircle size={22} />}
                          </div>
                          <div>
                            <h4 className="font-black text-sm dark:text-white tracking-tight">{tx.name}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{tx.date} • {tx.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-right">
                            <p className={`font-black text-lg ${tx.type === 'income' ? 'text-emerald-500' : 'dark:text-white'}`}>
                              {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </p>
                          </div>
                          <button 
                            onClick={() => deleteTx(tx.id)}
                            className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-rose-500 transition-all"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* New Transaction Modal */}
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
                <h3 className="text-xl font-black dark:text-white">Add Financial Entry</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleAddTx} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Description</label>
                  <input 
                    autoFocus
                    type="text"
                    required
                    placeholder="e.g. Salary, Rent, Coffee"
                    className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                    value={newTx.name}
                    onChange={e => setNewTx({...newTx, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Amount (₹)</label>
                    <input 
                      type="number"
                      required
                      placeholder="0.00"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                      value={newTx.amount}
                      onChange={e => setNewTx({...newTx, amount: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Type</label>
                    <select 
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 font-bold dark:text-white"
                      value={newTx.type}
                      onChange={e => setNewTx({...newTx, type: e.target.value as any})}
                    >
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20"
                >
                  Record Entry
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Finance;
