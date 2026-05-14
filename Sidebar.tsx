import React from 'react';

export const ResizableTh = ({ children, className = '', borderClass = 'border-[#34495E]' }: any) => {
  return (
    <th className={`p-0 border-r align-top ${borderClass} ${className} relative group bg-inherit`}>
      <div className="resize-x overflow-hidden px-4 py-3 min-w-[30px] w-[150px] max-w-[500px] whitespace-nowrap h-full bg-inherit">
        {children}
      </div>
    </th>
  )
}
