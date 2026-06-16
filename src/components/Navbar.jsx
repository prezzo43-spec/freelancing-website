import React from 'react';

export default function Navbar({ userName }) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl leading-none">
              FH
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">FreelanceHub</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-sm font-medium text-gray-500">
              Welcome back, <span className="text-gray-900">{userName}</span>
            </span>
            <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold border border-blue-200">
              {userName.charAt(0)}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}