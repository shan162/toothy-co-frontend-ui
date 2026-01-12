import AdminSideBar from './AdminSideBar';
import PatientSidebar from './PatientSidebar';

export default function AppSideBar({ userRole, onCollapseChange, currentPage, onNavigate }) {
  if (userRole === 'admin' || userRole === 'dentist') {
    return <AdminSideBar onCollapseChange={onCollapseChange} currentPage={currentPage} onNavigate={onNavigate} />;
  }
  if (userRole === 'patient') {
    return <PatientSidebar onCollapseChange={onCollapseChange} currentPage={currentPage} onNavigate={onNavigate} />;
  }
  
  return <div className="w-64 bg-gray-200">Please Login</div>; // Fallback
}