export interface DashboardKpi {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: Date;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon?: string;
}
