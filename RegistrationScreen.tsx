import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';

export const LoginPage = ({ onLogin }: { onLogin: (uname: string) => void }) => {
  const [username, setUsername] = useState('');

  return (
    <div className="min-h-screen bg-brand-offwhite flex flex-col justify-center items-center p-4 selection:bg-brand-red selection:text-white">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl flex flex-col p-8 md:p-10 border border-gray-100">
        <div className="flex justify-center mb-8">
          <Logo collapsed={false} />
        </div>
        <h2 className="text-3xl font-sans font-bold text-center mb-2 text-black">Welcome Back</h2>
        <p className="text-gray-500 font-sans text-center mb-8">Please enter your details to sign in.</p>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 font-sans">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Admin" 
              className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-red transition-all" 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 font-sans">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full px-4 py-3 bg-brand-offwhite border border-gray-200 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-red transition-all" 
            />
          </div>
          <Button onClick={() => onLogin(username || 'Admin')} className="w-full py-4 text-lg mt-6 shadow-lg shadow-brand-red/20 font-bold">
            Sign In <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
