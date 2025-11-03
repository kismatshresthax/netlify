import React from 'react';
import { useAuth } from '../../context/AuthContext';

type NavbarProps = {
  onToggleSidebar: any;
  currentPage: 'dashboard' | 'users' | 'charts' | 'profile' | string;
};

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, currentPage }) => {
  const { user } = useAuth() as {
    user?: {
      name?: string;
      avatar?: string;
    };
  };

  const pageLabels: Record<string, string> = {
    dashboard: 'Dashboard',
    users: 'Users Table',
    charts: 'Charts',
    profile: 'Profile',
  };

  return (
    <div className='h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6'>
      <div className='flex items-center space-x-4'>
        {/* Mobile Menu Toggle */}
        <button
          onClick={onToggleSidebar}
          className='lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors'>
          <svg
            className='w-6 h-6 text-gray-600'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4 6h16M4 12h16M4 18h16'
            />
          </svg>
        </button>

        {/* Page Title */}
        <div>
          <h1 className='text-xl font-bold text-gray-900'>
            {pageLabels[currentPage] || 'Dashboard'}
          </h1>
          <p className='text-xs text-gray-500 hidden sm:block'>
            Welcome back, {user?.name ?? 'Guest'}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className='flex items-center space-x-4'>
        {/* Notifications */}
        <button className='relative p-2 rounded-lg hover:bg-gray-100 transition-colors'>
          <svg
            className='w-6 h-6 text-gray-600'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
            />
          </svg>
          <span className='absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full'></span>
        </button>

        {/* User Avatar */}
        <div className='flex items-center space-x-2'>
          <img
            src={user?.avatar || '/default-avatar.png'}
            alt={user?.name || 'User'}
            className='w-8 h-8 rounded-full ring-2 ring-blue-100'
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
