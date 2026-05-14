import React from 'react';

export const Input = ({ label, className = '', ...props }: any) => (
  <div className={`w-full ${className}`}>
    {label && <label className="block text-sm font-semibold text-gray-700 mb-1 font-sans">{label}</label>}
    <input className="w-full px-4 py-2.5 bg-brand-offwhite border border-gray-200 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-red transition-all placeholder-gray-400" {...props} />
  </div>
);
