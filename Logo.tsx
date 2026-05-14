import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', onClick, ...props }: any) => {
  const base = "inline-flex gap-2 items-center justify-center font-sans font-medium transition-colors focus:outline-none rounded-full px-6 py-3 cursor-pointer";
  const variants = {
    primary: "bg-brand-red text-white hover:brightness-90 shadow-md",
    secondary: "bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
  };
  return (
    <button onClick={onClick} className={`${base} ${(variants as any)[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
