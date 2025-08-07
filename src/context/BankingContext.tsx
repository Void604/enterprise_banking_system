import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface Account {
  id: string;
  type: 'checking' | 'savings' | 'credit';
  balance: number;
  accountNumber: string;
  isActive: boolean;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  description: string;
  accountId: string;
  targetAccountId?: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  memberSince: Date;
}

interface BankingState {
  customer: Customer;
  accounts: Account[];
  transactions: Transaction[];
  isLoading: boolean;
}

type BankingAction =
  | { type: 'ADD_ACCOUNT'; payload: Account }
  | { type: 'UPDATE_ACCOUNT'; payload: { id: string; updates: Partial<Account> } }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_CUSTOMER'; payload: Partial<Customer> }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: BankingState = {
  customer: {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, New York, NY 10001',
    dateOfBirth: '1985-06-15',
    memberSince: new Date('2020-01-15'),
  },
  accounts: [
    {
      id: '1',
      type: 'checking',
      balance: 542050,
      accountNumber: '****1234',
      isActive: true,
    },
    {
      id: '2',
      type: 'savings',
      balance: 1275025,
      accountNumber: '****5678',
      isActive: true,
    },
    {
      id: '3',
      type: 'credit',
      balance: -125000,
      accountNumber: '****9012',
      isActive: true,
    },
  ],
  transactions: [
    {
      id: '1',
      type: 'deposit',
      amount: 150000,
      description: 'Salary Deposit',
      accountId: '1',
      timestamp: new Date('2024-01-15T10:30:00'),
      status: 'completed',
    },
    {
      id: '2',
      type: 'withdrawal',
      amount: 20000,
      description: 'ATM Withdrawal',
      accountId: '1',
      timestamp: new Date('2024-01-14T14:20:00'),
      status: 'completed',
    },
    {
      id: '3',
      type: 'transfer',
      amount: 50000,
      description: 'Transfer to Savings',
      accountId: '1',
      targetAccountId: '2',
      timestamp: new Date('2024-01-13T16:45:00'),
      status: 'completed',
    },
  ],
  isLoading: false,
};

function bankingReducer(state: BankingState, action: BankingAction): BankingState {
  switch (action.type) {
    case 'ADD_ACCOUNT':
      return {
        ...state,
        accounts: [...state.accounts, action.payload],
      };
    case 'UPDATE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.map(account =>
          account.id === action.payload.id
            ? { ...account, ...action.payload.updates }
            : account
        ),
      };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case 'UPDATE_CUSTOMER':
      return {
        ...state,
        customer: { ...state.customer, ...action.payload },
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
}

const BankingContext = createContext<{
  state: BankingState;
  dispatch: React.Dispatch<BankingAction>;
} | null>(null);

export function BankingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bankingReducer, initialState);

  return (
    <BankingContext.Provider value={{ state, dispatch }}>
      {children}
    </BankingContext.Provider>
  );
}

export function useBanking() {
  const context = useContext(BankingContext);
  if (!context) {
    throw new Error('useBanking must be used within a BankingProvider');
  }
  return context;
}