import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './page/Login';

import LandingPage from './page/LandingPage';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Dashboard from './page/Dashboard';
import UsersTable from './components/users/UsersTable';
import Charts from './components/charts/ChartDisplay';
import Profile from './components/profile/ProfileForm';

const App = () => {
  const [view, setView] = useState('landing');
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setView('landing');
    setPage('dashboard');
  };

  if (view === 'landing' && !isAuthenticated) {
    return <LandingPage onGetStarted={() => setView('login')} />;
  }

  if (view === 'login' && !isAuthenticated) {
    return <Login onLoginSuccess={() => setView('dashboard')} onBack={() => setView('landing')} />;
  }

  if (isAuthenticated || view === 'dashboard') {
    return (
      <div className='flex h-screen bg-gray-50'>
        <Sidebar
          isOpen={sidebarOpen}
          currentPage={page}
          onNavigate={(p) => {
            setPage(p);
            setSidebarOpen(false);
          }}
          onLogout={handleLogout}
        />
        <div className='flex-1 flex flex-col overflow-hidden'>
          <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} currentPage={page} />
          <main className='flex-1 overflow-y-auto'>
            {page === 'dashboard' && <Dashboard />}
            {page === 'users' && <UsersTable />}
            {page === 'charts' && <Charts />}
            {page === 'profile' && <Profile />}
          </main>
        </div>
      </div>
    );
  }

  return null;
};

// ============================================
// EXPORT WITH AUTH PROVIDER
// ============================================
export default () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);
