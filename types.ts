
export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  type: TransactionType;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate: string;
  completed: boolean;
}

export interface Loan {
  id: string;
  name: string;
  principal: number;
  interestRate: number; // annual percentage
  tenureMonths: number;
  startDate: string;
}

export interface HealthRecord {
  id: string;
  weight: number; // kg
  height: number; // cm
  date: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface UserStats {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  tasksCompleted: number;
  pendingTasks: number;
}
