import React from 'react';

export const SelectBox = ({ label, options = [], className = '', ...props }: any) => (
  <div className={`w-full ${className}`}>
    {label && <label className="block text-sm font-semibold text-gray-700 mb-1 font-sans">{label}</label>}
    <select className="w-full px-4 py-2.5 bg-brand-offwhite border border-gray-200 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-red transition-all cursor-pointer select-none appearance-none" {...props}>
      <option value="">Select...</option>
      {options.map((opt: string, i: number) => <option key={i} value={opt}>{opt}</option>)}
    </select>
  </div>
);
