import { useState } from 'react';
import AppSideBar from './components/SideBar/AppSideBar';
import MainLayout from './components/mainLayout';

//public pages
import LandingPage from './pages/public/Landingpage';
import Login from './pages/auth/login';

// Admin pages
import Dashboard from './pages/admin/dashboard';
import Appointments from './pages/admin/appointments';
import ManagePatients from './pages/admin/managepatients';
import Dentist from './pages/admin/dentist';
import Procspricing from './pages/admin/procspricing';
import Reports from './pages/admin/reports';

// Patient pages
import BookingAppt from './pages/patient/bookingAppt';
import History from './pages/patient/history';
import ProfilePage from './pages/patient/profilepage';

function App() {
  const [userRole, setUserRole] = useState('admin');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('landing'); // Start at landing
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login status

  // Navigation handler
  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  // Helper to handle login success
  const handleLoginSuccess = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setCurrentPage('dashboard'); // Redirect to dashboard after login
  };

  // Render dashboard page based on currentPage and userRole
  const renderPage = () => {
    if (userRole === 'admin') {
      switch (currentPage) {
        case 'dashboard': return <Dashboard />;
        case 'appointments': return <Appointments />;
        case 'patients': return <ManagePatients />;
        case 'dentists': return <Dentist />;
        case 'procedures': return <Procspricing />;
        case 'reports': return <Reports />;
        default: return <Dashboard />;
      }
    } else {
      switch (currentPage) {
        case 'home': return <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">Welcome to Patient Portal</div>;
        case 'booking': return <BookingAppt />;
        case 'history': return <History />;
        case 'profile': return <ProfilePage />;
        default: return <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">Welcome to Patient Portal</div>;
      }
    }
  };

  // --- LOGIC SPLIT: PUBLIC VS PRIVATE ---

  // 1. Show Public Pages (Landing/Login) if not logged in
  if (!isLoggedIn) {
    if (currentPage === 'login') {
      return <Login onLogin={handleLoginSuccess} onNavigate={handleNavigate} />;
    }
    // Default to Landing Page
    return <LandingPage onNavigate={handleNavigate} />;
  }

  // 2. Show Application (Sidebar + Layout) if logged in
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#FCFAFF' }}>
      <AppSideBar 
        userRole={userRole} 
        onCollapseChange={setIsSidebarCollapsed}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={() => {
          setIsLoggedIn(false);
          setCurrentPage('landing');
        }}
      />
      
      <MainLayout isCollapsed={isSidebarCollapsed}>
        <header className="mb-6">
          <h1 className="text-2xl font-bold capitalize" style={{ color: '#4C0064' }}>
            {userRole} Portal
          </h1>
        </header>

        {renderPage()}
      </MainLayout>
    </div>
  );
}

export default App;