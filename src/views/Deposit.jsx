import React from 'react';

export default function Deposit() {
  return (
    <div className="max-w-xl mx-auto pt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-10 rounded-t-3xl"></div>
        
        <div className="relative z-10">
          <div className="mx-auto w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mb-6 shadow-sm border border-blue-200">
            💎
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Recharge Your Account</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
            Purchase premium bid credits to pitch for high-value projects and secure more clients.
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8 text-left">
            <h4 className="font-bold text-gray-900 mb-4">Premium Pack Includes:</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="text-green-500">✔</span> 50 Premium Bids
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="text-green-500">✔</span> Highlighted Proposals
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="text-green-500">✔</span> Instant Account Crediting
              </li>
            </ul>
          </div>

          {/* REAL SHUJAA PAY LINK */}
          <a 
            href="https://shujaapay.me/pay/58831b7aR" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full bg-gray-900 hover:bg-black text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 text-center text-lg"
          >
            Pay with Shujaa Pay
          </a>
          <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
            🔒 Secure transaction via Shujaa Pay
          </p>
        </div>
      </div>
    </div>
  );
}