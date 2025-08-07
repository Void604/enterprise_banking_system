import React, { useState } from 'react';
import { ArrowUpDown, Send, Download, Upload, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { useBanking, Transaction } from '../context/BankingContext';
import { formatCurrency, parseCurrency } from '../utils/currency';
import LoadingSpinner from './LoadingSpinner';

export default function TransactionProcessor() {
  const { state, dispatch } = useBanking();
  const { accounts } = state;
  const [transactionType, setTransactionType] = useState<'deposit' | 'withdrawal' | 'transfer'>('deposit');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('');
  const [targetAccount, setTargetAccount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccount || !amount || parseFloat(amount) <= 0) {
      return;
    }

    setIsProcessing(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const transaction: Transaction = {
      id: Date.now().toString(),
      type: transactionType,
      amount: parseFloat(amount),
      description: description || getDefaultDescription(),
      accountId: selectedAccount,
      targetAccountId: transactionType === 'transfer' ? targetAccount : undefined,
      timestamp: new Date(),
      status: 'completed',
    };

    // Update account balances
    const sourceAccount = accounts.find(acc => acc.id === selectedAccount);
    if (sourceAccount) {
      let newBalance = sourceAccount.balance;
      
      if (transactionType === 'deposit') {
        newBalance += parseFloat(amount);
      } else if (transactionType === 'withdrawal') {
        newBalance -= parseFloat(amount);
      } else if (transactionType === 'transfer') {
        newBalance -= parseFloat(amount);
        // Update target account
        const targetAcc = accounts.find(acc => acc.id === targetAccount);
        if (targetAcc) {
          dispatch({
            type: 'UPDATE_ACCOUNT',
            payload: {
              id: targetAccount,
              updates: { balance: targetAcc.balance + parseFloat(amount) }
            }
          });
        }
      }

      dispatch({
        type: 'UPDATE_ACCOUNT',
        payload: {
          id: selectedAccount,
          updates: { balance: newBalance }
        }
      });
    }

    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });

    setIsProcessing(false);
    setShowSuccess(true);
    
    // Reset form
    setAmount('');
    setDescription('');
    
    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getDefaultDescription = () => {
    switch (transactionType) {
      case 'deposit':
        return 'Cash Deposit';
      case 'withdrawal':
        return 'Cash Withdrawal';
      case 'transfer':
        return 'Account Transfer';
      default:
        return 'Transaction';
    }
  };

  const transactionOptions = [
    {
      type: 'deposit',
      name: 'Deposit',
      icon: Upload,
      color: 'from-green-500 to-emerald-600',
      description: 'Add money to account'
    },
    {
      type: 'withdrawal',
      name: 'Withdrawal',
      icon: Download,
      color: 'from-red-500 to-pink-600',
      description: 'Withdraw money from account'
    },
    {
      type: 'transfer',
      name: 'Transfer',
      icon: ArrowUpDown,
      color: 'from-blue-500 to-cyan-600',
      description: 'Transfer between accounts'
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Transaction Center</h1>
        <p className="text-slate-600">Process deposits, withdrawals, and transfers securely.</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center space-x-3 animate-slide-in-right z-50">
          <CheckCircle className="h-6 w-6" />
          <span className="font-semibold">Transaction completed successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transaction Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 animate-slide-up">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">New Transaction</h2>

            {/* Transaction Type Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 mb-4">Transaction Type</label>
              <div className="grid grid-cols-3 gap-4">
                {transactionOptions.map((option, index) => (
                  <button
                    key={option.type}
                    type="button"
                    onClick={() => setTransactionType(option.type as any)}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 animate-slide-up ${
                      transactionType === option.type
                        ? 'border-blue-500 bg-blue-50 scale-105'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`bg-gradient-to-r ${option.color} p-3 rounded-xl mb-4 mx-auto w-fit`}>
                      <option.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{option.name}</h3>
                    <p className="text-xs text-slate-600">{option.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Source Account Selection */}
              <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {transactionType === 'deposit' ? 'Deposit to Account' : 'From Account'}
                </label>
                <select
                  value={selectedAccount}
                  onChange={(e) => setSelectedAccount(e.target.value)}
                  className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  required
                >
                  <option value="">Select an account</option>
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.type.charAt(0).toUpperCase() + account.type.slice(1)} - {account.accountNumber} 
                      ({formatCurrency(account.balance)})
                    </option>
                  ))}
                </select>
              </div>

              {/* Target Account Selection (for transfers) */}
              {transactionType === 'transfer' && (
                <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
                  <label className="block text-sm font-medium text-slate-700 mb-2">To Account</label>
                  <select
                    value={targetAccount}
                    onChange={(e) => setTargetAccount(e.target.value)}
                    className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select target account</option>
                    {accounts
                      .filter(account => account.id !== selectedAccount)
                      .map((account) => (
                        <option key={account.id} value={account.id}>
                          {account.type.charAt(0).toUpperCase() + account.type.slice(1)} - {account.accountNumber}
                          ({formatCurrency(account.balance)})
                        </option>
                      ))}
                  </select>
                </div>
              )}

              {/* Amount Input */}
              <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
                <label className="block text-sm font-medium text-slate-700 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 text-lg">₹</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              {/* Description Input */}
              <div className="animate-slide-up" style={{ animationDelay: '600ms' }}>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description (Optional)</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder={getDefaultDescription()}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing || !selectedAccount || !amount || parseFloat(amount) <= 0}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none animate-slide-up flex items-center justify-center space-x-3"
                style={{ animationDelay: '700ms' }}
              >
                {isProcessing ? (
                  <>
                    <LoadingSpinner />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    <span>Process Transaction</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Transaction Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Transaction Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-slate-600">Type:</span>
                <span className="font-semibold capitalize">{transactionType}</span>
              </div>
              
              {amount && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount:</span>
                  <span className="font-semibold text-2xl text-green-600">
                    {formatCurrency(parseCurrency(amount))}
                  </span>
                </div>
              )}

              {selectedAccount && (
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    {transactionType === 'deposit' ? 'To:' : 'From:'}
                  </span>
                  <span className="font-semibold">
                    {accounts.find(acc => acc.id === selectedAccount)?.accountNumber}
                  </span>
                </div>
              )}

              {transactionType === 'transfer' && targetAccount && (
                <div className="flex justify-between">
                  <span className="text-slate-600">To:</span>
                  <span className="font-semibold">
                    {accounts.find(acc => acc.id === targetAccount)?.accountNumber}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white animate-slide-up" style={{ animationDelay: '400ms' }}>
            <h3 className="text-lg font-bold mb-4">Today's Activity</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Transactions:</span>
                <span className="font-bold">{state.transactions.filter(t => 
                  new Date(t.timestamp).toDateString() === new Date().toDateString()
                ).length}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Volume:</span>
                <span className="font-bold">
                  {formatCurrency(state.transactions
                    .filter(t => new Date(t.timestamp).toDateString() === new Date().toDateString())
                    .reduce((sum, t) => sum + t.amount, 0))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}