import React, { useState } from 'react';
import { Upload } from 'lucide-react';

export const DuesScreen = ({ students, onView }: any) => {
  const [filters, setFilters] = useState({
    id: '', name: '', contact: '', address: '', subject: '', admDate: '', dueFees: ''
  });
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const duesList = students.filter((s:any) => s.dueFees > 0);
  const filtered = duesList.filter((s:any) => {
    const sDate = s.lastDate ? new Date(s.lastDate) : null;
    const inRange = (!dateRange.start || (sDate && sDate >= new Date(dateRange.start))) &&
                    (!dateRange.end || (sDate && sDate <= new Date(dateRange.end)));
    return (
      inRange &&
      (filters.id === '' || s.id.includes(filters.id)) &&
      (filters.name === '' || s.name.toLowerCase().includes(filters.name.toLowerCase())) &&
      (filters.contact === '' || s.contact.includes(filters.contact)) &&
      (filters.address === '' || s.address.toLowerCase().includes(filters.address.toLowerCase())) &&
      (filters.subject === '' || s.subjects.toLowerCase().includes(filters.subject.toLowerCase())) &&
      (filters.admDate === '' || s.admDate.includes(filters.admDate)) &&
      (filters.dueFees === '' || s.dueFees.toString().includes(filters.dueFees))
    );
  });

  return (
    <div className="h-full flex flex-col bg-white animate-in fade-in duration-500 shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-[#2C3E50] p-3 border-b border-[#34495E] flex justify-between items-center px-6">
        <h2 className="text-[#ECF0F1] font-sans text-xl">List Of Due Payment</h2>
        <button onClick={() => {
          const headers = ['Reg. ID', 'Std. Name', 'Mobile No', 'Address', 'Subjects', 'Adm. Date', 'Last Date', 'Due Fees'];
          const rows = filtered.map((s:any) => [s.id || '', s.name || '', s.contact || '', `${s.address || ''} ${s.fullAddress || ''}`.trim(), s.subjects || '', s.admDate || '', s.lastDate || '', s.dueFees || '0']);
          const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))].join("\n");
          const encodedUri = encodeURI(csvContent);
          const link = document.createElement("a");
          link.setAttribute("href", encodedUri);
          link.setAttribute("download", "due_payments.csv");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }} className="flex items-center gap-2 px-3 py-1.5 bg-brand-red text-white border border-transparent rounded hover:brightness-90 text-sm font-bold shadow-sm transition-colors cursor-pointer">
          <Upload className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="flex-1 overflow-auto bg-white relative">
        <div className="min-w-full inline-block align-middle">
           <table className="w-full text-left font-sans text-sm">
             <thead className="bg-[#2C3E50] text-[#ECF0F1] uppercase text-xs sticky top-0 z-10 whitespace-nowrap">
               <tr>
                 <th className="px-3 py-3 border-r border-[#34495E]">Reg. ID</th>
                 <th className="px-3 py-3 border-r border-[#34495E]">Std. Name</th>
                 <th className="px-3 py-3 border-r border-[#34495E]">Mobile No</th>
                 <th className="px-3 py-3 border-r border-[#34495E]">Address</th>
                 <th className="px-3 py-3 border-r border-[#34495E]">Subjects</th>
                 <th className="px-3 py-3 border-r border-[#34495E]">Adm. Date</th>
                 <th className="px-3 py-3 border-r border-[#34495E]">Last Date</th>
                 <th className="px-3 py-3">Due Fees</th>
               </tr>
               <tr className="bg-brand-offwhite text-gray-800 border-b border-gray-200">
                 <td className="p-1 border-r border-gray-200"><input type="text" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.id} onChange={e=>setFilters({...filters, id: e.target.value})} /></td>
                 <td className="p-1 border-r border-gray-200"><input type="text" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.name} onChange={e=>setFilters({...filters, name: e.target.value})} /></td>
                 <td className="p-1 border-r border-gray-200"><input type="text" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.contact} onChange={e=>setFilters({...filters, contact: e.target.value})} /></td>
                 <td className="p-1 border-r border-gray-200"><input type="text" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.address} onChange={e=>setFilters({...filters, address: e.target.value})} /></td>
                 <td className="p-1 border-r border-gray-200"><input type="text" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.subject} onChange={e=>setFilters({...filters, subject: e.target.value})} /></td>
                 <td className="p-1 border-r border-gray-200"><input type="date" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.admDate} onChange={e=>setFilters({...filters, admDate: e.target.value})} /></td>
                 <td className="p-1 border-r border-gray-200 flex gap-1"><input type="date" className="w-1/2 p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-[10px]" value={dateRange.start} onChange={e=>setDateRange({...dateRange, start: e.target.value})} title="Start Date" /><input type="date" className="w-1/2 p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-[10px]" value={dateRange.end} onChange={e=>setDateRange({...dateRange, end: e.target.value})} title="End Date" /></td>
                 <td className="p-1"><input type="text" className="w-full p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={filters.dueFees} onChange={e=>setFilters({...filters, dueFees: e.target.value})} /></td>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-200 text-gray-700 bg-white">
               {filtered.map((s:any) => (
                 <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                   <td className="px-4 py-2 border-r border-gray-200 font-mono text-brand-red font-semibold cursor-pointer hover:underline" onClick={() => onView(s.id)}>{s.id}</td>
                   <td className="px-4 py-2 border-r border-gray-200 cursor-pointer hover:underline font-semibold" onClick={() => onView(s.id)}>{s.name}</td>
                   <td className="px-4 py-2 border-r border-gray-200 font-mono">{s.contact}</td>
                   <td className="px-4 py-2 border-r border-gray-200">{s.address}</td>
                   <td className="px-4 py-2 border-r border-gray-200 font-medium">{s.subjects}</td>
                   <td className="px-4 py-2 border-r border-gray-200">{s.admDate}</td>
                   <td className="px-4 py-2 border-r border-gray-200 text-brand-red font-medium">{s.lastDate}</td>
                   <td className="px-4 py-2 text-black font-semibold text-right">{s.dueFees}</td>
                 </tr>
               ))}
               {filtered.length === 0 && (
                 <tr><td colSpan={8} className="text-center py-12 text-gray-500">No records found.</td></tr>
               )}
             </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};
