import React, { useState } from 'react';
import { Search, ChevronDown, Printer, User } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { SelectBox } from '../components/SelectBox';

export const ConfigScreen = ({ students, themeColor, setThemeColor }: any) => {
   const [tab, setTab] = useState('subject');
   const [searchIcard, setSearchIcard] = useState('');
   const [selectedIcardStudent, setSelectedIcardStudent] = useState<any>(null);
   const [showIcardSearch, setShowIcardSearch] = useState(false);
   
   const filteredIcardStudents = students?.filter((s:any) => 
     s.id.includes(searchIcard) || s.name.toLowerCase().includes(searchIcard.toLowerCase()) || s.contact.includes(searchIcard)
   ) || [];

   const handlePrintIcard = () => {
     window.print();
   };

   const themeOptions = [
     { name: 'Red', color: '#C0272D' },
     { name: 'Blue', color: '#2563EB' },
     { name: 'Green', color: '#16A34A' },
     { name: 'Orange', color: '#EA580C' },
     { name: 'Custom', isCustom: true }
   ];

   return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
       <div className="flex flex-col space-y-2 print:hidden">
        <h1 className="text-3xl font-sans font-bold text-black">Configuration & Tools</h1>
        <p className="text-gray-500 font-sans text-sm">Manage subjects, materials, users, generate ID cards and customize theme.</p>
       </div>

       <div className="flex flex-wrap gap-4 bg-white p-2 rounded-full border border-gray-200 shadow-sm w-fit print:hidden">
         <button onClick={() => setTab('subject')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'subject' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>Subjects</button>
         <button onClick={() => setTab('material')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'material' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>Materials</button>
         <button onClick={() => setTab('user')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'user' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>Users</button>
         <button onClick={() => setTab('icard')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'icard' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>I-Card Generator</button>
         <button onClick={() => setTab('theme')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'theme' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>Theme</button>
       </div>

       {tab === 'theme' && (
         <div className="bg-white p-4 sm:p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6 h-fit max-w-xl print:hidden">
            <h3 className="font-bold text-xl border-b border-gray-100 pb-3">Customize Theme Color</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {themeOptions.slice(0, 4).map(option => (
                <button
                  key={option.color}
                  onClick={() => setThemeColor(option.color)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${themeColor === option.color ? 'border-brand-red bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <div className="w-8 h-8 rounded-full shadow-sm" style={{ backgroundColor: option.color }}></div>
                  <span className="text-sm font-semibold text-gray-700">{option.name}</span>
                </button>
              ))}
              <div className={`col-span-2 md:col-span-1 flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${!themeOptions.slice(0, 4).map(o => o.color).includes(themeColor) ? 'border-brand-red bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                 <input 
                   type="color" 
                   value={!themeOptions.slice(0, 4).map(o => o.color).includes(themeColor) ? themeColor : '#000000'}
                   onChange={(e) => setThemeColor(e.target.value)}
                   className="w-8 h-8 cursor-pointer rounded overflow-hidden" 
                 />
                 <span className="text-sm font-semibold text-gray-700">Custom</span>
              </div>
            </div>
         </div>
       )}

       {tab !== 'icard' && tab !== 'theme' && (
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 print:hidden">
            <div className="md:col-span-1 bg-white p-4 sm:p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6 h-fit">
               <h3 className="font-bold text-xl border-b border-gray-100 pb-3">{`Add New ${tab}`}</h3>
               
               {tab === 'subject' && (
                 <div className="space-y-4">
                   <Input label="Subject Name *" placeholder="e.g. Science Batch" />
                   <Input type="number" label="Fee Amount *" placeholder="0" />
                 </div>
               )}
               {tab === 'material' && (
                 <div className="space-y-4">
                   <Input label="Material Name *" placeholder="e.g. Backpack, M" />
                   <Input type="number" label="Cost amount" placeholder="0" />
                 </div>
               )}
               {tab === 'user' && (
                 <div className="space-y-4">
                   <Input label="Username *" placeholder="Enter username" />
                   <Input type="password" label="Password *" placeholder="Enter password" />
                   <SelectBox label="Role *" options={['Admin', 'Manager', 'Staff']} />
                 </div>
               )}
               
               <Button className="w-full bg-brand-red text-white hover:brightness-90 font-bold py-3">{`Save ${tab}`}</Button>
            </div>

            <div className="md:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col min-h-[400px]">
               <div className="p-6 bg-gray-50 border-b border-gray-200 font-bold text-lg capitalize">{`Existing ${tab}s`}</div>
               <div className="p-4 text-center text-sm text-gray-500 my-auto flex-1 flex items-center justify-center">
                 <p>List of configured {tab}s will appear here.</p>
               </div>
            </div>
         </div>
       )}

       {tab === 'icard' && (
         <div className="flex flex-col xl:flex-row gap-8 items-start">
            <div className="w-full xl:w-96 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 print:hidden">
              <h3 className="font-bold text-xl mb-4">Select Student</h3>
               <div className="relative mb-6">
                 <div 
                   className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 cursor-pointer flex justify-between items-center hover:border-brand-red transition-colors"
                   onClick={() => setShowIcardSearch(!showIcardSearch)}
                 >
                    <span className="text-gray-600 font-sans text-sm">{selectedIcardStudent ? selectedIcardStudent.name : 'Select student...'}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                 </div>
                 {showIcardSearch && (
                   <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden flex flex-col">
                      <div className="p-2 border-b border-gray-100 bg-gray-50 sticky top-0 relative">
                         <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                         <input 
                           type="text" 
                           autoFocus
                           placeholder="Search ID or Name..."
                           className="w-full pl-8 pr-3 py-1.5 border border-gray-200 rounded-md text-sm outline-none focus:border-brand-red"
                           value={searchIcard}
                           onChange={(e) => setSearchIcard(e.target.value)}
                         />
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {filteredIcardStudents.map((s:any) => (
                          <div key={s.id} onClick={() => {
                            setSelectedIcardStudent(s);
                            setShowIcardSearch(false);
                          }} className="px-4 py-2 hover:bg-brand-red hover:text-white cursor-pointer border-b border-gray-50 last:border-0 font-sans text-sm transition-colors group">
                             <div className="font-bold">{s.id} - {s.name}</div>
                             <div className="text-xs text-gray-400 group-hover:text-white/80">{s.contact}</div>
                          </div>
                        ))}
                        {filteredIcardStudents.length === 0 && <div className="p-4 text-center text-sm text-gray-500">No records.</div>}
                      </div>
                   </div>
                 )}
               </div>

               {selectedIcardStudent && (
                 <Button onClick={handlePrintIcard} className="w-full bg-brand-red hover:brightness-90 text-white font-bold py-3 text-sm flex gap-2 justify-center items-center">
                   <Printer className="w-4 h-4"/> Print ID Card
                 </Button>
               )}
            </div>

            {selectedIcardStudent ? (
              <div className="flex-1 flex justify-center w-full">
                {/* ID Card Layout */}
                <div className="w-[300px] h-[450px] bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden relative print:shadow-none print:border-black flex flex-col">
                   <div className="bg-brand-red px-4 py-4 text-center text-white relative flex-shrink-0 border-b-4 border-[#34495E]">
                      <h2 className="font-extrabold tracking-widest text-lg uppercase shadow-sm">Shree Ram<br/>Classes</h2>
                      <p className="text-[9px] mt-1 opacity-90 uppercase tracking-widest">Education For Excellence</p>
                   </div>
                   <div className="flex-1 flex flex-col items-center pt-8 pb-4 px-4 bg-gray-50 relative z-10">
                      <div className="absolute top-0 left-0 w-full h-12 bg-brand-red transform -skew-y-3 origin-top-left -z-10"></div>
                      <div className="w-24 h-24 bg-white rounded-lg p-1 shadow-md border border-gray-200 mb-4 z-10 flex-shrink-0">
                         <div className="w-full h-full bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                            <User className="w-12 h-12 text-gray-400" />
                         </div>
                      </div>
                      <h3 className="font-bold text-lg text-black uppercase text-center leading-tight mb-1">{selectedIcardStudent.name}</h3>
                      <p className="text-[10px] text-gray-500 font-bold mb-4 uppercase tracking-wider">{selectedIcardStudent.subjects}</p>
                      
                      <div className="w-full space-y-2 text-xs font-sans mt-auto">
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-gray-500 font-bold">F. Name</span>
                          <span className="font-bold">{selectedIcardStudent.father}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-gray-500 font-bold">Parent Name</span>
                          <span className="font-bold">{selectedIcardStudent.parentName || selectedIcardStudent.father}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-brand-red font-bold">Reg ID</span>
                          <span className="font-mono font-bold">{selectedIcardStudent.id}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-gray-500 font-bold">D.O.B</span>
                          <span className="font-bold">--</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-gray-500 font-bold">Contact</span>
                          <span className="font-bold">{selectedIcardStudent.contact}</span>
                        </div>
                        <div className="flex flex-col pt-1">
                          <span className="text-gray-500 font-bold mb-0.5">Address</span>
                          <span className="font-bold text-[10px] leading-tight break-words">{selectedIcardStudent.address} {selectedIcardStudent.fullAddress && `- ${selectedIcardStudent.fullAddress}`}</span>
                        </div>
                      </div>
                   </div>
                   <div className="bg-[#34495E] p-2 text-center text-[9px] text-white uppercase tracking-widest flex-shrink-0">
                     Valid For 1 Year
                   </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center p-12 border-2 border-dashed border-gray-200 rounded-3xl text-gray-400 font-medium font-sans print:hidden">
                Select a student to generate ID Card
              </div>
            )}
         </div>
       )}
    </div>
   )
}
