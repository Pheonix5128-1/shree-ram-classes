/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard, UserPlus, Users, IndianRupee, BookOpen, FileText, 
  Activity, BadgeIcon as Badge, ImagePlus, UserCog, Receipt, User,
  ChevronLeft, ChevronRight, ArrowRight, CheckCircle2, Menu,
  Clock, GraduationCap, Bell, ArrowUpRight, Search, FileEdit, Megaphone,
  Camera, Edit2, Flag, Trash2, Calendar, Settings, Printer, Upload, X, ChevronDown, Check
} from 'lucide-react';

import { DashboardHome } from './pages/DashboardHome';
import { RegistrationScreen } from './pages/RegistrationScreen';
import { StudentsScreen } from './pages/StudentsScreen';
import { PaymentScreen } from './pages/PaymentScreen';
import { DuesScreen } from './pages/DuesScreen';
import { ConfigScreen } from './pages/ConfigScreen';
import { PlaceholderScreen } from './pages/PlaceholderScreen';
import { LoginPage } from './pages/LoginPage';

import { ResizableTh } from './components/ResizableTh';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { SelectBox } from './components/SelectBox';
import { Logo } from './components/Logo';
import { Sidebar } from './components/Sidebar';
import { StudentViewModal } from './components/StudentViewModal';

// --- Main Application Component ---
const initialStudents = Array.from({length: 20}).map((_, i) => ({
  id: `${1239 + i}`,
  type: 'New Admission',
  name: `Student Name ${i+1}`,
  father: `Father ${i+1}`,
  parentName: `Parent ${i+1}`,
  gender: i % 2 === 0 ? 'Female' : 'Male',
  contact: `81144${Math.floor(10000 + Math.random() * 90000)}`,
  address: ['Shivaji Nagar', 'Kishangarh', 'Dindwada', 'Parbtasar', 'Tonkda'][i%5],
  subjects: ['12 Month (12000)', '-', 'Crash Course'][i%3],
  materials: ['Bag, M', 'R1, M', 'R2, R3, M'][i%3],
  admDate: '2022-07-22',
  lastDate: '2023-10-30',
  dueFees: [7000, 4000, 5000, 6000, 1500, 8000][i%6]
}));

export default function App() {
  const [currentView, setCurrentView] = useState('login');
  const [sidebarExpanded, setSidebarExpanded] = useState(() => window.innerWidth > 768);
  const [loggedInUser, setLoggedInUser] = useState('Admin');
  const [students, setStudents] = useState<any[]>(initialStudents);
  const [editStudentId, setEditStudentId] = useState<string | null>(null);
  const [viewStudentId, setViewStudentId] = useState<string | null>(null);
  const [themeColor, setThemeColor] = useState(() => localStorage.getItem('app-theme') || '#C0272D');

  useEffect(() => {
    document.documentElement.style.setProperty('--theme-color', themeColor);
    localStorage.setItem('app-theme', themeColor);
  }, [themeColor]);

  if (currentView === 'login') {
    return <LoginPage onLogin={(uname) => {
      setLoggedInUser(uname);
      setCurrentView('dashboard');
    }} />;
  }

  const viewStudentData = viewStudentId ? students.find(s => s.id === viewStudentId) : null;

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-brand-offwhite text-black font-sans selection:bg-brand-red selection:text-white relative">
      <div className="md:hidden flex flex-row items-center justify-between bg-white border-b border-gray-200 px-4 py-3 shrink-0 relative z-30">
         <div className="flex items-center gap-3">
             <Logo collapsed={false} />
         </div>
         <button onClick={() => setSidebarExpanded(true)} className="p-2 text-gray-600 hover:text-brand-red cursor-pointer">
             <Menu className="w-6 h-6" />
         </button>
      </div>

      <Sidebar 
        isExpanded={sidebarExpanded} 
        setIsExpanded={setSidebarExpanded} 
        currentView={currentView} 
        setCurrentView={(view: string) => {
          if (view !== 'registration') setEditStudentId(null);
          setCurrentView(view);
          if (window.innerWidth <= 768) setSidebarExpanded(false);
        }} 
        loggedInUser={loggedInUser}
      />

      <main className={`flex-1 overflow-y-auto w-full relative min-w-0 selection:bg-brand-red selection:text-white ${currentView === 'students' || currentView === 'dues' ? 'p-0' : 'p-6 md:p-8'}`}>
        <div className={`mx-auto h-full ${currentView === 'students' || currentView === 'dues' ? 'max-w-none' : 'max-w-[1600px]'}`}>
          {currentView === 'dashboard' && <DashboardHome loggedInUser={loggedInUser} students={students} onView={setViewStudentId} setCurrentView={setCurrentView} />}
          {currentView === 'registration' && <RegistrationScreen students={students} editStudentId={editStudentId} />}
          {currentView === 'students' && <StudentsScreen students={students} setStudents={setStudents} onEdit={(id: string) => { setEditStudentId(id); setCurrentView('registration'); }} onView={setViewStudentId} />}
          {(currentView === 'payment' || currentView === 'payment_make' || currentView === 'payment_view') && <PaymentScreen students={students} onView={setViewStudentId} currentTab={currentView === 'payment_view' ? 'view' : 'make'} />}
          {currentView === 'dues' && <DuesScreen students={students} onView={setViewStudentId} />}
          {currentView === 'config' && <ConfigScreen students={students} themeColor={themeColor} setThemeColor={setThemeColor} />}
          {currentView !== 'dashboard' && currentView !== 'registration' && currentView !== 'students' && !currentView.startsWith('payment') && currentView !== 'dues' && currentView !== 'config' && (
            <PlaceholderScreen id={currentView} />
          )}
        </div>
      </main>
      
      <StudentViewModal student={viewStudentData} onClose={() => setViewStudentId(null)} onEdit={() => { setEditStudentId(viewStudentData?.id); setCurrentView('registration'); setViewStudentId(null); }} />
    </div>
  );
}
