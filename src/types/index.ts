export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthSession {
  user: User;
  token: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  members: User[];
  createdAt: string;
  updatedAt: string;
}

export type SplitType = 'equal' | 'custom';

export interface Share {
  userId: string;
  amount: number;
}

export interface ExpenseInput {
  description: string;
  amount: number;
  paidBy: string;
  date: string;
  splitType: SplitType;
  participants: string[];
  shares?: Share[];
}

export interface Expense extends ExpenseInput {
  id: string;
  groupId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  shares: Share[];
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface Balance {
  userId: string;
  paid: number;
  owed: number;
  sent: number;
  received: number;
  net: number;
}

export interface Transfer {
  fromUserId: string;
  toUserId: string;
  amount: number;
}

export interface Balances {
  groupId: string;
  balances: Balance[];
  suggestions: Transfer[];
}

export interface Settlement extends Transfer {
  id: string;
  groupId: string;
  createdAt: string;
}
