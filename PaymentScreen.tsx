import React, { useState } from 'react';
import { Search, Bell, X, Users, IndianRupee, Receipt, Clock, UserPlus, FileText, ArrowRight, ArrowUpRight } from 'lucide-react';

export const DashboardHome = ({ loggedInUser, students, onView, setCurrentView }: { loggedInUser: string, students: any[], onView: (id: string) => void, setCurrentView: (view: string) => void }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [search, setSearch] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  const demoAlerts = students.filter(s => s.lastDate === tomorrowStr && s.type === 'Demo').map(s => ({
    time: "Action Required",
    title: `Demo Expiring: ${s.name}`,
    desc: `Student ID: ${s.id}. Demo ends tomorrow.`,
    type: 'alert',
    studentId: s.id
  }));

  const activities = [
    ...demoAlerts,
    { time: "10 mins ago", title: "Fee received from Rahul Verma", desc: "₹5,000 paid via UPI towards Dues.", type: 'payment' },
    { time: "1 hr ago", title: "Material Uploaded for Subject: Physics", desc: "New notes uploaded by Admin.", type: 'material' },
    { time: "3 hrs ago", title: "New Registration", desc: "Generated ID for recent registrations." },
    { time: "Yesterday", title: "Performance Report Processed", desc: "Reports for 12th Science generated successfully.", type: 'report' },
  ];

  const filteredSearch = search ? students.filter(s => 
    Object.values(s).some(val => 
      typeof val === 'string' && val.toLowerCase().includes(search.toLowerCase())
    )
  ).slice(0, 8) : [];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 bg-gradient-to-r from-[#2C3E50] to-[#1a252f] rounded-[2rem] p-8 sm:p-10 text-white shadow-xl">
        <div>
          <h1 className="text-4xl font-sans font-bold text-white mb-2">Welcome back, {loggedInUser}</h1>
          <p className="text-gray-300 font-sans text-base font-medium">Here's a quick overview of Shree Ram Classes today.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <Search className="w-5 h-5 absolute left-4 text-gray-400 top-1/2 -translate-y-1/2 group-focus-within:text-brand-red transition-colors z-20" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students (Name, ID, Father, Mobile)..." className="pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-full text-sm font-sans focus:outline-none focus:bg-white focus:text-black focus:border-white transition-all w-64 md:w-80 placeholder:text-gray-300 relative z-10" />
            {search && (
              <div className="absolute top-14 left-0 right-0 bg-white shadow-2xl rounded-2xl overflow-hidden z-40 border border-gray-100 flex flex-col max-h-80 text-black">
                {filteredSearch.map(s => (
                  <div key={s.id} onClick={() => { setSearch(''); onView(s.id); }} className="px-5 py-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer flex justify-between items-center group">
                    <div>
                      <div className="font-bold text-sm tracking-tight group-hover:text-brand-red transition-colors">{s.name}</div>
                      <div className="text-xs text-gray-500">ID: {s.id} • Mobile: {s.contact}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-red group-hover:-rotate-45 transition-all" />
                  </div>
                ))}
                {filteredSearch.length === 0 && <div className="p-4 text-sm text-gray-500 text-center">No matching students found</div>}
              </div>
            )}
          </div>
          <div className="relative">
            <button onClick={() => setShowNotifications(!showNotifications)} className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors cursor-pointer relative">
              <Bell className="w-5 h-5 text-white" />
              <span className="absolute top-2 right-2 w-3 h-3 bg-brand-red rounded-full border-2 border-[#2C3E50]"></span>
            </button>
            {showNotifications && (
              <div className="absolute right-0 top-full mt-3 w-80 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden z-30 text-black">
                <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-black text-sm uppercase tracking-wider">Notifications</h3>
                  <button onClick={() => setShowNotifications(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200"><X className="w-4 h-4 text-gray-500 hover:text-black"/></button>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                  {activities.map((act, i) => (
                    <div 
                      key={i} 
                      className="p-4 hover:bg-brand-offwhite transition-colors cursor-pointer group"
                      onClick={() => {
                        if ('studentId' in act && act.studentId) {
                          onView(act.studentId as string);
                          setShowNotifications(false);
                        }
                      }}
                    >
                      <div className="flex justify-between items-start mb-1.5">
                        <h4 className="font-bold text-black font-sans text-sm group-hover:text-brand-red transition-colors leading-tight pr-4">{act.title}</h4>
                        <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-semibold border border-gray-200 whitespace-nowrap">{act.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-sans">{act.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Students", value: students.length.toString(), align: "+2% this month", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
          { title: "Total Earnings", value: "₹12.5L", align: "This Month", icon: IndianRupee, color: "text-green-600", bg: "bg-green-50" },
          { title: "Fees Collected", value: "₹4.5L", align: "Today", icon: Receipt, color: "text-purple-600", bg: "bg-purple-50" },
          { title: "Upcoming Dues", value: "₹2.1L", align: "Next 7 days", icon: Clock, color: "text-brand-red", bg: "bg-brand-red/10" },
        ].map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between min-h-[11rem] hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden relative group">
            <div className="flex justify-between items-start relative z-10">
              <span className="text-gray-500 text-sm font-sans font-bold uppercase tracking-wider">{card.title}</span>
              <div className={`p-3 rounded-2xl ${card.bg} ${card.color} shadow-sm border border-white/50 group-hover:scale-110 transition-transform`}>
                <card.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="relative z-10">
              <div className="text-4xl font-sans font-extrabold text-black tracking-tight">{card.value}</div>
              <div className="text-sm font-semibold text-gray-400 mt-1">{card.align}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-sans font-bold text-black px-2 uppercase tracking-wide">
            Quick Actions
          </h2>
          <div className="space-y-3">
            {[
              { label: "Register New Student", icon: UserPlus, action: () => setCurrentView('registration') },
              { label: "Collect Fee Payment", icon: IndianRupee, action: () => setCurrentView('payment') },
              { label: "Upload Material", icon: FileText, action: () => setCurrentView('config') },
            ].map((action, i) => (
              <button key={i} onClick={action.action} className="w-full flex items-center justify-between p-5 bg-white border border-gray-200 rounded-[1.5rem] shadow-sm hover:shadow-md hover:border-brand-red hover:bg-brand-red hover:text-white transition-all group cursor-pointer">
                <div className="flex items-center gap-4 font-sans font-bold text-black group-hover:text-white transition-colors">
                  <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-white/20 transition-colors">
                    <action.icon className="w-5 h-5 text-gray-600 group-hover:text-white" /> 
                  </div>
                  {action.label}
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-4 flex flex-col">
            <h2 className="text-xl font-sans font-bold text-black px-2 uppercase tracking-wide flex justify-between items-center w-full">
              Last Payments
              <button className="text-xs font-bold text-brand-red hover:brightness-75 hover:underline cursor-pointer normal-case tracking-normal">View All</button>
            </h2>
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 flex-1 flex flex-col gap-4">
              {[
                { name: "Rahul Verma", id: "1234", amount: "₹5000", time: "Today 10:30 AM" },
                { name: "Vijay Sharma", id: "1235", amount: "₹2500", time: "Today 09:15 AM" },
                { name: "Anita Choudhary", id: "1236", amount: "₹7000", time: "Yesterday" },
                { name: "Neha Singh", id: "1237", amount: "₹4500", time: "Yesterday" }
              ].map((pay, i) => (
                <div key={i} className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-2xl border border-transparent hover:border-gray-100 transition-colors cursor-pointer group">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform shadow-sm">
                      {pay.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-black group-hover:text-brand-red transition-colors">{pay.name}</h4>
                      <p className="text-xs text-gray-500 font-medium">Reg ID: {pay.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-green-600 text-lg">{pay.amount}</p>
                    <p className="text-xs text-gray-400 font-medium">{pay.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 flex flex-col">
            <h2 className="text-xl font-sans font-bold text-black px-2 uppercase tracking-wide flex justify-between items-center w-full">
              Upcoming Dues
              <button className="text-xs font-bold text-brand-red hover:brightness-75 hover:underline cursor-pointer normal-case tracking-normal">View All</button>
            </h2>
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6 flex-1 flex flex-col gap-4">
              {[
                { name: "Suresh", id: "1255", amount: "₹6000", due: "10-Dec-2022" },
                { name: "Vikash", id: "1299", amount: "₹9000", due: "05-Jan-2023" },
                { name: "Pankaj", id: "1312", amount: "₹11000", due: "10-Jan-2023" },
                { name: "Himanshu", id: "1276", amount: "₹10000", due: "10-Dec-2022" }
              ].map((due, i) => (
                <div key={i} className="flex justify-between items-center p-4 hover:bg-brand-red/10 rounded-2xl border border-transparent hover:border-brand-red/20 transition-colors cursor-pointer group">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform shadow-sm">
                      {due.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-black">{due.name}</h4>
                      <p className="text-xs text-gray-500 font-medium">Reg ID: {due.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-brand-red text-lg">{due.amount}</p>
                    <p className="text-xs text-gray-400 font-medium">Due: {due.due}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
