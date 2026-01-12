import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { DashboardSquare02Icon, Calendar02Icon, UserGroupIcon, Doctor02Icon, DentalCareIcon , WaterfallDown01Icon, Logout05Icon, ArrowLeftDoubleIcon } from '@hugeicons/core-free-icons';

import logoImage from '../../assets/whiteTransparentcropped.png';
export default function AdminSideBar({ onCollapseChange, currentPage, onNavigate }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleToggle = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    if (onCollapseChange) {
      onCollapseChange(newState);
    }
  };
  
  return (
    <aside 
      className={`h-screen flex flex-col fixed left-0 top-0 rounded-r-xl ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
      style={{
        backgroundColor: 'rgba(76, 0, 100, 0.7)', // #4C0064 at 70% opacity
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease-in-out',
      }}
    >
      {/* Header Section */}
      <div className={`p-4 flex items-center h-20 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && (
          <img 
            src={logoImage} 
            alt="ToothyCo Logo" 
            className="w-auto h-12 transition-opacity duration-300 ease-in-out"
          />
        )}
        {!isCollapsed && (
          <button
            onClick={handleToggle}
            className="text-white hover:text-pink-300 transition-all duration-200 ease-in-out hover:scale-110 p-1"
            aria-label="Collapse sidebar"
          >
            <HugeiconsIcon
              icon={ArrowLeftDoubleIcon}
              size={16}
              color="#ffffff"
              strokeWidth={2}
            />
          </button>
        )}
        {isCollapsed && (
          <button
            onClick={handleToggle}
            className="text-white hover:text-pink-300 transition-all duration-200 ease-in-out hover:scale-110 p-1"
            aria-label="Expand sidebar"
          >
            <HugeiconsIcon
              icon={ArrowLeftDoubleIcon}
              size={16}
              color="#ffffff"
              strokeWidth={2}
            />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-2">
        <SidebarItem 
          icon={<HugeiconsIcon
            icon={DashboardSquare02Icon}
            size={16}
            color="#ffffff"
            strokeWidth={2}
          />}
          label="Dashboard" 
          active={currentPage === 'dashboard'} 
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('dashboard')}
        />
        <SidebarItem 
          icon={<HugeiconsIcon
            icon={Calendar02Icon}
            size={16}
            color="#ffffff"
            strokeWidth={2}
          />}
          label="Appointments" 
          active={currentPage === 'appointments'} 
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('appointments')}
        />
        <SidebarItem 
          icon={<HugeiconsIcon
            icon={UserGroupIcon}
            size={16}
            color="#ffffff"
            strokeWidth={2}
          />}
          label="Patients" 
          active={currentPage === 'patients'} 
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('patients')}
        />
        <SidebarItem 
          icon={<HugeiconsIcon
            icon={Doctor02Icon}
            size={16}
            color="#ffffff"
            strokeWidth={2}
          />}
          label="Dentists" 
          active={currentPage === 'dentists'} 
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('dentists')}
        />
        <SidebarItem 
          icon={<HugeiconsIcon
            icon={DentalCareIcon}
            size={16}
            color="#ffffff"
            strokeWidth={2}
          />}
          label="Procedures & Pricing" 
          active={currentPage === 'procedures'} 
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('procedures')}
        />
        <SidebarItem 
          icon={<HugeiconsIcon
            icon={WaterfallDown01Icon}
            size={16}
            color="#ffffff"
            strokeWidth={2}
          />}
          label="Reports" 
          active={currentPage === 'reports'} 
          isCollapsed={isCollapsed}
          onClick={() => onNavigate('reports')}
        />
      </nav>

      {/* Logout at bottom */}
      <div className={`p-4 ${isCollapsed ? 'flex flex-col items-center gap-2' : 'rounded-xl'}`}>
        <button 
          className={`flex items-center gap-3 rounded-xl transition-all font-medium ${
            isCollapsed 
              ? 'justify-center w-full p-2 text-white hover:bg-purple-500/50' 
              : 'justify-center w-full p-3 hover:opacity-90'
          }`}
          style={!isCollapsed ? { backgroundColor: '#E8DEF8' } : {}}
        >
          <span>
            <HugeiconsIcon
            icon={Logout05Icon}
            size={16}
            color={isCollapsed ? "#ffffff" : "#4C0064"}
            strokeWidth={2}
          /></span>
          {!isCollapsed && <span className="font-medium text-[#4C0064]">Logout</span>}
        </button>
      </div>
    </aside>
  );
}

// Small helper component to keep code clean
function SidebarItem({ icon, label, active = false, isCollapsed = false, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 p-4 rounded-xl font-medium text-white transition-all duration-200 ease-in-out ${
        active 
          ? 'bg-purple-500/50' 
          : 'hover:bg-purple-500/30'
      } ${isCollapsed ? 'justify-center w-full' : 'w-full'}`}
      title={isCollapsed ? label : ''}
    >
      <span className="text-xl transition-transform duration-200">{icon}</span>
      {!isCollapsed && (
        <span className="transition-opacity duration-200 ease-in-out">
          {label}
        </span>
      )}
    </button>
  );
}
