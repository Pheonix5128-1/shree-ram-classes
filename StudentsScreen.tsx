import React, { useState, useEffect } from 'react';
import { Search, Printer, Upload, X } from 'lucide-react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const PaymentScreen = ({ students, onView, currentTab = 'make' }: any) => {
  const [tab, setTab] = useState(currentTab);
  
  useEffect(() => {
    setTab(currentTab);
  }, [currentTab]);

  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  
  const [viewFilters, setViewFilters] = useState({ receipt: '', date: '', id: '', name: '', amount: '' });
  const [receiptToPrint, setReceiptToPrint] = useState<any>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  const nextMonth = d.toISOString().split('T')[0];

  const filtered = search ? students.filter((s:any) => s.id.includes(search) || s.name.toLowerCase().includes(search.toLowerCase())) : [];

  const deposits = students.slice(0, 10).map((s:any, i:number) => ({
    receipt: `RCP-29${i}1`,
    date: today,
    id: s.id,
    name: s.name,
    amount: s.dueFees ? 1500 + i*100 : 0,
    student: s
  }));

  const filteredDeposits = deposits.filter((d:any) => 
    (viewFilters.receipt === '' || d.receipt.toLowerCase().includes(viewFilters.receipt.toLowerCase())) &&
    (viewFilters.date === '' || d.date.includes(viewFilters.date)) &&
    (viewFilters.id === '' || d.id.includes(viewFilters.id)) &&
    (viewFilters.name === '' || d.name.toLowerCase().includes(viewFilters.name.toLowerCase())) &&
    (viewFilters.amount === '' || d.amount.toString().includes(viewFilters.amount))
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    const el = document.getElementById('receipt-print-area');
    if (!el) return;
    
    // Load script dynamically
    if (!(window as any).html2pdf) {
      const script = document.createElement('script');
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.onload = () => {
        (window as any).html2pdf().from(el).save(`${receiptToPrint.receipt || 'receipt'}.pdf`);
      };
      document.head.appendChild(script);
    } else {
      (window as any).html2pdf().from(el).save(`${receiptToPrint.receipt || 'receipt'}.pdf`);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Receipt No', 'Date', 'Reg ID', 'Name', 'Amount'];
    const rows = filteredDeposits.map((d:any) => [d.receipt, d.date, d.id, d.name, d.amount]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "deposits.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
    <div className={`space-y-6 pb-12 animate-in fade-in duration-500 print:hidden`}>
       <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-sans font-bold text-black">Payment & Deposits</h1>
        <p className="text-gray-500 font-sans text-sm">Manage student fee deposits.</p>
       </div>

       <div className="flex flex-wrap gap-4 bg-white p-2 rounded-full border border-gray-200 shadow-sm w-fit">
         <button onClick={() => setTab('make')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'make' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>Make Payment</button>
         <button onClick={() => setTab('view')} className={`px-6 py-2.5 rounded-full font-sans font-bold text-sm transition-all ${tab === 'view' ? 'bg-brand-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>View Deposits</button>
       </div>

       {tab === 'make' && (
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2rem] p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col gap-6 relative">
               <h3 className="text-xl font-bold font-sans">Search Student</h3>
               <div className="relative z-10">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search by Reg ID or Name..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-brand-red" value={search} onChange={(e) => {
                    setSearch(e.target.value);
                    if (selectedStudent && e.target.value !== selectedStudent.name && e.target.value !== selectedStudent.id) {
                      setSelectedStudent(null);
                    }
                  }} />
               </div>
               
               {search && !selectedStudent && (
                 <div className="absolute top-[120px] left-8 right-8 bg-white shadow-xl rounded-xl border border-gray-100 max-h-60 overflow-auto divide-y divide-gray-100 z-50">
                   {filtered.map((s:any) => (
                     <div key={s.id} onClick={() => { setSelectedStudent(s); setSearch(s.name); }} className="p-4 cursor-pointer hover:bg-brand-red hover:text-white group transition-colors flex justify-between items-center">
                        <div>
                          <div className="font-bold group-hover:text-white">Reg ID: {s.id}</div>
                          <div className="text-sm text-gray-500 group-hover:text-white/80">{s.name} | Due: <span className="font-bold text-brand-red group-hover:text-white">{s.dueFees}</span></div>
                        </div>
                     </div>
                   ))}
                   {filtered.length === 0 && <div className="p-4 text-gray-500 text-center text-sm">No student found</div>}
                 </div>
               )}

               <div className="mt-4 p-5 border border-blue-100 bg-blue-50/50 rounded-2xl space-y-3">
                  <h4 className="font-bold text-black border-b border-blue-100 pb-2">Student Details</h4>
                  <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
                    <div className="text-gray-500">Name:</div><div className="font-medium">{selectedStudent?.name || '-'}</div>
                    <div className="text-gray-500">Father:</div><div className="font-medium">{selectedStudent?.father || '-'}</div>
                    <div className="text-gray-500">Contact:</div><div className="font-medium">{selectedStudent?.contact || '-'}</div>
                    <div className="text-gray-500">Subject:</div><div className="font-medium">{selectedStudent?.subjects || '-'}</div>
                  </div>
               </div>
            </div>

            <div className="bg-white rounded-[2rem] p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col gap-6">
               <h3 className="text-xl font-bold font-sans">Deposit Details</h3>
               <div className="space-y-4">
                  <Input type="date" label="Deposit Date *" defaultValue={today} max={today} disabled={!selectedStudent} />
                  <Input type="number" label="Deposit Amount Rs. *" placeholder="0" disabled={!selectedStudent} />
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 grid grid-cols-2 gap-4">
                     <div>
                       <label className="text-xs text-gray-500 block mb-1">Total Deposited</label>
                       <div className="font-bold text-lg text-green-600">5000</div>
                     </div>
                     <div>
                       <label className="text-xs text-gray-500 block mb-1">Due Amount</label>
                       <div className="font-bold text-lg text-brand-red">{selectedStudent ? selectedStudent.dueFees : '0'}</div>
                     </div>
                  </div>
                  <Input type="date" label="Next Deposit Date" defaultValue={nextMonth} disabled={!selectedStudent} />
                  
                  <Button className="w-full py-4 mt-4 bg-green-600 hover:bg-green-700 shadow-md text-lg font-bold text-white rounded-xl" disabled={!selectedStudent}>Deposit Now</Button>
               </div>
            </div>
         </div>
       )}

       {tab === 'view' && (
         <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col relative">
           <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold">Recent Deposits</h3>
              <button onClick={handleExportCsv} className="flex items-center gap-2 px-3 py-1.5 bg-brand-red text-white border border-transparent rounded hover:brightness-90 text-sm font-bold shadow-sm transition-colors cursor-pointer">
                <Upload className="w-4 h-4" /> Export CSV
              </button>
           </div>
           <div className="overflow-x-auto w-full">
             <div className="min-w-full inline-block align-middle">
               <table className="w-full text-sm font-sans text-left">
                 <thead className="bg-[#2C3E50] text-[#ECF0F1] uppercase text-xs sticky top-0 z-10 whitespace-nowrap">
                 <tr>
                   <th className="px-4 py-3 border-r border-[#34495E] font-bold">Receipt No</th>
                   <th className="px-4 py-3 border-r border-[#34495E] font-bold">Date</th>
                   <th className="px-4 py-3 border-r border-[#34495E] font-bold">Reg ID</th>
                   <th className="px-4 py-3 border-r border-[#34495E] font-bold w-full">Name</th>
                   <th className="px-4 py-3 border-r border-[#34495E] text-right font-bold w-[120px]">Amount</th>
                   <th className="px-4 py-3 text-center font-bold w-[120px]">Action</th>
                 </tr>
                 <tr className="bg-brand-offwhite text-gray-800 border-b border-gray-200">
                   <td className="p-1 border-r border-gray-200"><input type="text" className="w-full min-w-[100px] p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={viewFilters.receipt} onChange={e=>setViewFilters({...viewFilters, receipt: e.target.value})} placeholder="Search Receipt..." /></td>
                   <td className="p-1 border-r border-gray-200"><input type="date" className="w-full min-w-[110px] p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={viewFilters.date} onChange={e=>setViewFilters({...viewFilters, date: e.target.value})} /></td>
                   <td className="p-1 border-r border-gray-200"><input type="text" className="w-full min-w-[100px] p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={viewFilters.id} onChange={e=>setViewFilters({...viewFilters, id: e.target.value})} placeholder="Search ID..." /></td>
                   <td className="p-1 border-r border-gray-200"><input type="text" className="w-full min-w-[120px] p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={viewFilters.name} onChange={e=>setViewFilters({...viewFilters, name: e.target.value})} placeholder="Search Name..." /></td>
                   <td className="p-1 border-r border-gray-200"><input type="text" className="w-full min-w-[80px] p-1 border border-gray-300 rounded outline-none focus:border-brand-red text-xs" value={viewFilters.amount} onChange={e=>setViewFilters({...viewFilters, amount: e.target.value})} placeholder="Amount..." /></td>
                   <td className="p-1 min-w-[120px]"></td>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-200">
                 {filteredDeposits.map((d:any, i:number) => (
                   <tr key={i} className="hover:bg-gray-50">
                     <td className="px-4 py-4 border-r border-gray-200 font-mono">{d.receipt}</td>
                     <td className="px-4 py-4 border-r border-gray-200">{d.date}</td>
                     <td className="px-4 py-4 border-r border-gray-200 font-mono text-brand-red font-bold cursor-pointer hover:underline" onClick={() => onView(d.id)}>{d.id}</td>
                     <td className="px-4 py-4 border-r border-gray-200 font-semibold cursor-pointer hover:underline" onClick={() => onView(d.id)}>{d.name}</td>
                     <td className="px-4 py-4 border-r border-gray-200 text-right font-bold text-green-600">₹{d.amount}</td>
                     <td className="px-4 py-4 flex justify-center">
                       <button onClick={() => { setReceiptToPrint(d); setShowPrintModal(true); }} className="flex items-center gap-2 px-3 py-1 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-brand-red transition-colors text-xs font-semibold shadow-sm cursor-pointer"><Printer className="w-3 h-3"/> Print / PDF</button>
                     </td>
                   </tr>
                 ))}
                 {filteredDeposits.length === 0 && (
                   <tr><td colSpan={6} className="text-center py-8 text-gray-500">No deposits found.</td></tr>
                 )}
               </tbody>
             </table>
             </div>
           </div>
         </div>
       )}
    </div>

    {/* Printable Receipt Modal */}
    {receiptToPrint && showPrintModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 print:p-0 print:bg-transparent">
        <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto flex flex-col print:overflow-visible print:shadow-none print:max-h-none print:rounded-none">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0 z-10 print:hidden">
            <h3 className="font-bold text-lg">Print Receipt</h3>
            <div className="flex gap-2">
              <button onClick={handleDownloadPdf} className="px-4 py-2 bg-blue-600 border border-transparent rounded hover:bg-blue-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer">
                Download PDF
              </button>
              <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-brand-red text-white border border-transparent rounded hover:brightness-90 text-sm font-bold shadow-sm transition-colors cursor-pointer">
                <Printer className="w-4 h-4"/> Print
              </button>
              <button onClick={() => setShowPrintModal(false)} className="p-2 hover:bg-gray-200 rounded-lg text-gray-500 hover:text-black transition-colors cursor-pointer ml-2">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-8 print:p-0" id="receipt-print-area" style={{ backgroundColor: '#fff' }}>
             <div className="p-8 font-sans w-full mx-auto border-2 border-black rounded-lg">
              <div className="text-center pb-6 border-b-2 border-black mb-6">
                <h1 className="text-3xl font-extrabold uppercase tracking-widest text-black">Shree Ram Classes</h1>
                <p className="text-gray-600 text-sm mt-1">123 Education Street, Knowledge Park</p>
                <p className="font-bold mt-4 text-xl border border-black inline-block px-4 py-1 uppercase rounded">Fee Receipt</p>
              </div>
              <div className="flex justify-between mb-8 text-sm">
                <div>
                  <p><span className="font-bold text-gray-600">Receipt No:</span> <span className="font-mono font-bold text-black">{receiptToPrint.receipt}</span></p>
                  <p><span className="font-bold text-gray-600">Date:</span> <span className="font-bold text-black">{receiptToPrint.date}</span></p>
                </div>
                <div className="text-right">
                  <p><span className="font-bold text-gray-600">Reg ID:</span> <span className="font-mono font-bold text-black">{receiptToPrint.id}</span></p>
                </div>
              </div>
              <table className="w-full text-left mb-8 border-collapse border border-black">
                <thead className="bg-gray-100 uppercase text-xs font-bold border-b border-black">
                  <tr>
                    <th className="p-3 border-r border-black w-3/5">Particulars</th>
                    <th className="p-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 border-b border-black">
                  <tr>
                    <td className="p-3 border-r border-black flex flex-col gap-1">
                      <span className="font-bold text-xl">{receiptToPrint.name}</span>
                      <span className="text-gray-600 text-sm">Course: {receiptToPrint.student?.subjects || '-'}</span>
                      <span className="text-gray-600 text-sm">Contact: {receiptToPrint.student?.contact || '-'}</span>
                    </td>
                    <td className="p-3 align-top text-right">
                       <div className="flex flex-col justify-end h-full gap-1.5 text-sm tabular-nums text-black w-full min-w-[200px] ml-auto pb-1 mt-6">
                         <div className="flex justify-between"><span>Total Amount:</span> <span>₹12000</span></div>
                         <div className="flex justify-between text-gray-400"><span>Previous Paid:</span> <span>₹{12000 - (Number(receiptToPrint.amount) || 0) - (Number(receiptToPrint.student?.dueFees) || 0)}</span></div>
                         <div className="flex justify-between font-bold text-base border-b border-gray-200 pb-1"><span>Current Paid:</span> <span>₹{receiptToPrint.amount}</span></div>
                         <div className="flex justify-between font-bold text-base pt-1"><span>Total Remaining:</span> <span>₹{receiptToPrint.student?.dueFees || 0}</span></div>
                       </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="flex justify-between items-end pb-8">
                <div className="text-sm">
                  <p className="font-bold">Payment Mode: Cash/Online</p>
                  <p className="text-gray-500 italic mt-2">*This is a computer generated receipt.</p>
                </div>
                <div className="text-center">
                  <div className="w-40 border-b border-gray-400 mb-2"></div>
                  <p className="font-bold text-sm text-gray-600">Authorized Signatory</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  )
}
