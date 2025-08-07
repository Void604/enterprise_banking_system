import React, { useState } from 'react';
import { Plus, CreditCard, PiggyBank, Wallet } from 'lucide-react';
import { useBanking, Account } from '../context/BankingContext';
import AccountCard from './AccountCard';

export default function AccountManager() {
  const { state, dispatch } = useBanking();
  const { accounts } = state;
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAccountType, setNewAccountType] = useState<'checking' | 'savings' | 'credit'>('checking');

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const newAccount: Account = {
      id: Date.now().toString(),
      type: newAccountType,
      balance: 0,
      accountNumber: `****${Math.floor(1000 + Math.random() * 9000)}`,
      isActive: true,
    };
    
    dispatch({ type: 'ADD_ACCOUNT', payload: newAccount });
    setShowCreateForm(false);
  };

  const accountTypes = [
    { 
      type: 'checking', 
      name: 'Checking Account', 
      icon: CreditCard, 
      description: 'For daily expenses and transactions',
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    { 
      type: 'savings', 
      name: 'Savings Account', 
      icon: PiggyBank, 
      description: 'Earn interest on your savings',
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    { 
      type: 'credit', 
      name: 'Credit Account', 
      icon: Wallet, 
      description: 'Access to credit line',
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Account Management</h1>
          <p className="text-slate-600">Manage your accounts and create new ones.</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Account</span>
        </button>
      </div>

      {/* Existing Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {accounts.map((account, index) => (
          <div
            key={account.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <AccountCard account={account} />
          </div>
        ))}
      </div>

      {/* Create New Account Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 animate-scale-up">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Create New Account</h2>
            
            <form onSubmit={handleCreateAccount}>
              <div className="space-y-4 mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Select Account Type
                </label>
                {accountTypes.map((type) => (
                  <div
                    key={type.type}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      newAccountType === type.type
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => setNewAccountType(type.type as 'checking' | 'savings' | 'credit')}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${type.bg}`}>
                        <type.icon className={`h-6 w-6 ${type.color}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{type.name}</h3>
                        <p className="text-sm text-slate-600">{type.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 py-3 px-4 border border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}