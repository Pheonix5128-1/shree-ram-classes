import React from 'react';

export const Logo = ({ collapsed = false }: { collapsed?: boolean }) => (
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 rounded-full bg-brand-red flex-shrink-0 text-white flex items-center justify-center font-sans text-2xl font-bold shadow-sm">
      SR
    </div>
    {!collapsed && (
      <div className="flex flex-col">
        <span className="font-sans text-xl font-bold tracking-tight text-black leading-tight">Shree Ram<br /><span className="text-sm font-sans tracking-normal font-semibold text-gray-500 leading-tight">Classes</span></span>
      </div>
    )}
  </div>
);

export default Logo;
