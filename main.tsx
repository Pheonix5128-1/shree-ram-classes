import React from 'react';
import { X, User } from 'lucide-react';
import { Button } from './Button';

export const StudentViewModal = ({ student, onClose, onEdit }: { student: any, onClose: () => void, onEdit?: () => void }) => {
  if (!student) return null;
  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200" onClick={onClose}>
      <div className="bg-white rounded-[2rem] w-full max-w-5xl max-h-full overflow-hidden shadow-2xl relative flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="shrink-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-10">
          <div>
            <h2 className="text-2xl font-bold font-sans">Student Details</h2>
            <p className="text-gray-500 font-sans text-sm">Reg ID: <span className="font-mono text-brand-red font-bold">{student.id}</span></p>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors shadow-sm border border-gray-200 text-gray-600 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
           <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
             <div className="xl:col-span-1 flex flex-col items-center justify-center h-48 xl:h-full min-h-[12rem] bg-gray-50 border-2 border-gray-200 rounded-3xl">
                <User className="w-16 h-16 text-gray-300" />
             </div>
             
             <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Student Name</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.name}</div></div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Father Name</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.father}</div></div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Parent Name</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.parentName || student.father}</div></div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Gender</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.gender}</div></div>
                <div>
                  <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Mobile No</label>
                  <div className="font-medium text-lg border-b border-gray-100 pb-2 text-black flex items-center justify-between">
                    {student.contact}
                    <div className="flex gap-2">
                       <a href={`tel:${student.contact}`} className="p-1.5 bg-green-100 text-green-700 hover:bg-green-200 rounded-md transition-colors" title="Call">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                       </a>
                       <button onClick={() => { navigator.clipboard.writeText(student.contact); alert('Copied to clipboard'); }} className="p-1.5 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-md transition-colors" title="Copy Number">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                       </button>
                    </div>
                  </div>
                </div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">City / Address</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black whitespace-normal break-words">{student.address} {student.fullAddress && ` - ${student.fullAddress}`}</div></div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Type</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.type}</div></div>
             </div>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 pt-8 border-t border-gray-100">
             <div className="space-y-6">
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Subjects</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.subjects}</div></div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Materials</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.materials}</div></div>
             </div>
             <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex-1">
               <h3 className="font-bold border-b border-gray-200 pb-2 mb-4 text-gray-700">Financials</h3>
               <div className="space-y-2 text-sm text-gray-600">
                 <div className="flex justify-between"><span>Total Fees</span><span className="font-medium text-black">₹12,000</span></div>
                 <div className="flex justify-between"><span>Discount</span><span className="font-medium text-black">₹0</span></div>
                 <div className="flex justify-between pt-2 border-t border-gray-200 font-bold text-base mt-2"><span>Due Balance</span><span className="text-brand-red">₹{student.dueFees}</span></div>
               </div>
             </div>
             <div className="space-y-6">
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Admission Date</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.admDate}</div></div>
                <div><label className="text-xs text-gray-500 font-bold uppercase block mb-1">Last Date</label><div className="font-medium text-lg border-b border-gray-100 pb-2 text-black">{student.lastDate}</div></div>
             </div>
           </div>
        </div>
        
        {onEdit && (
          <div className="shrink-0 p-4 md:p-6 bg-white border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-3 shadow-[0_-10px_20px_rgba(0,0,0,0.02)] z-10 w-full rounded-b-[2rem]">
            <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">Close</Button>
            <Button onClick={onEdit} variant="primary" className="w-full sm:w-auto">Edit Student</Button>
          </div>
        )}
      </div>
    </div>
  )
}
