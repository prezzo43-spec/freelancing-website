import React from 'react';

export default function Overview({ user, totalBids, setActiveTab }) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Available Balance</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">${user.balance.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Bids Left</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{totalBids}</p>
          <p className="text-xs text-gray-400 mt-1">({user.freeBidsLeft} Free, {user.paidBids} Paid)</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Success Rate</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{user.completedJobs} Jobs</p>
          <p className="text-xs text-gray-400 mt-1">⭐ {user.rating} Average Rating</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
        <div>
          <h3 className="text-lg font-bold text-blue-900">Need more visibility?</h3>
          <p className="text-blue-700 mt-1">Upgrade your account with a premium bid pack to land higher-paying clients.</p>
        </div>
        <button 
          onClick={() => setActiveTab('deposit')}
          className="whitespace-nowrap bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-sm transition-colors"
        >
          Get Premium Bids
        </button>
      </div>
    </div>
  );
}