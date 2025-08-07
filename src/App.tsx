import React, { useState } from 'react';
import { BankingProvider } from './context/BankingContext';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AccountManager from './components/AccountManager';
import TransactionProcessor from './components/TransactionProcessor';
import CustomerProfile from './components/CustomerProfile';
import TransactionHistory from './components/TransactionHistory';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'accounts':
        return <AccountManager />;
      case 'transactions':
        return <TransactionProcessor />;
      case 'history':
        return <TransactionHistory />;
      case 'profile':
        return <CustomerProfile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <BankingProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="flex">
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
          <div className="flex-1 ml-64">
            <Header />
            <main className="p-8">
              <div className="animate-fade-in">
                {renderActiveView()}
              </div>
            </main>
          </div>
        </div>
      </div>
    </BankingProvider>
  );
}

export default App;