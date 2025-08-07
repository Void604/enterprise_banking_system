import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, X, Shield, CreditCard, Star } from 'lucide-react';
import { useBanking } from '../context/BankingContext';
import { formatCurrency } from '../utils/currency';

export default function CustomerProfile() {
  const { state, dispatch } = useBanking();
  const { customer, accounts, transactions } = state;
  const [isEditing, setIsEditing] = useState(false);
  const [editedCustomer, setEditedCustomer] = useState(customer);

  const handleSave = () => {
    dispatch({ type: 'UPDATE_CUSTOMER', payload: editedCustomer });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedCustomer(customer);
    setIsEditing(false);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date));
  };

  const calculateAccountAge = () => {
    const now = new Date();
    const memberSince = new Date(customer.memberSince);
    const years = now.getFullYear() - memberSince.getFullYear();
    const months = now.getMonth() - memberSince.getMonth();
    
    if (years > 0) {
      return `${years} year${years > 1 ? 's' : ''} ${months > 0 ? `${months} month${months > 1 ? 's' : ''}` : ''}`;
    }
    return `${months} month${months > 1 ? 's' : ''}`;
  };

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const totalTransactions = transactions.length;
  const averageTransactionAmount = totalTransactions > 0 
    ? transactions.reduce((sum, t) => sum + t.amount, 0) / totalTransactions 
    : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Customer Profile</h1>
          <p className="text-slate-600">Manage your personal information and account settings.</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center space-x-2"
          >
            <Edit className="h-5 w-5" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <div className="flex space-x-3">
            <button
              onClick={handleCancel}
              className="bg-slate-500 hover:bg-slate-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 flex items-center space-x-2"
            >
              <X className="h-5 w-5" />
              <span>Cancel</span>
            </button>
            <button
              onClick={handleSave}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center space-x-2"
            >
              <Save className="h-5 w-5" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 animate-slide-up">
            <div className="flex items-center space-x-6 mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {customer.firstName.charAt(0)}{customer.lastName.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {customer.firstName} {customer.lastName}
                </h2>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="text-slate-600 font-medium">Premium Member</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedCustomer.firstName}
                      onChange={(e) => setEditedCustomer({ ...editedCustomer, firstName: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                      <User className="h-5 w-5 text-slate-500" />
                      <span className="text-slate-900">{customer.firstName}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedCustomer.email}
                      onChange={(e) => setEditedCustomer({ ...editedCustomer, email: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                      <Mail className="h-5 w-5 text-slate-500" />
                      <span className="text-slate-900">{customer.email}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date of Birth</label>
                  {isEditing ? (
                    <input
                      type="date"
                      value={editedCustomer.dateOfBirth}
                      onChange={(e) => setEditedCustomer({ ...editedCustomer, dateOfBirth: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                      <Calendar className="h-5 w-5 text-slate-500" />
                      <span className="text-slate-900">{formatDate(new Date(customer.dateOfBirth))}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedCustomer.lastName}
                      onChange={(e) => setEditedCustomer({ ...editedCustomer, lastName: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                      <User className="h-5 w-5 text-slate-500" />
                      <span className="text-slate-900">{customer.lastName}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedCustomer.phone}
                      onChange={(e) => setEditedCustomer({ ...editedCustomer, phone: e.target.value })}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    />
                  ) : (
                    <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                      <Phone className="h-5 w-5 text-slate-500" />
                      <span className="text-slate-900">{customer.phone}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Member Since</label>
                  <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl">
                    <Shield className="h-5 w-5 text-slate-500" />
                    <span className="text-slate-900">{formatDate(customer.memberSince)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
              {isEditing ? (
                <textarea
                  value={editedCustomer.address}
                  onChange={(e) => setEditedCustomer({ ...editedCustomer, address: e.target.value })}
                  rows={3}
                  className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              ) : (
                <div className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                  <MapPin className="h-5 w-5 text-slate-500 mt-0.5" />
                  <span className="text-slate-900">{customer.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Account Statistics */}
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Account Overview</h3>
              <CreditCard className="h-6 w-6" />
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-white/80 text-sm">Total Balance</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(totalBalance)}
                </p>
              </div>
              <div>
                <p className="text-white/80 text-sm">Active Accounts</p>
                <p className="text-xl font-bold">{accounts.filter(a => a.isActive).length}</p>
              </div>
              <div>
                <p className="text-white/80 text-sm">Member Since</p>
                <p className="text-lg font-bold">{calculateAccountAge()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '300ms' }}>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Activity Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Transactions</span>
                <span className="font-bold text-slate-900">{totalTransactions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Average Amount</span>
                <span className="font-bold text-slate-900">
                  {formatCurrency(averageTransactionAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">This Month</span>
                <span className="font-bold text-green-600">
                  {transactions.filter(t => 
                    new Date(t.timestamp).getMonth() === new Date().getMonth()
                  ).length} transactions
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Security Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Two-Factor Authentication</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Email Notifications</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">SMS Alerts</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-4 rounded-lg font-medium transition-colors duration-200">
                Security Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}