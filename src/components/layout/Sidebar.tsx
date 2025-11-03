import React from 'react';
import { useAuth } from '../../context/AuthContext';

type SidebarProps = {
  isOpen: boolean;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
};

type User = {
  name?: string;
  avatar?: string;
  role?: 'admin' | 'viewer' | string;
};

type MenuItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  roles: string[];
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentPage, onNavigate, onLogout }) => {
  const { user } = useAuth() as {
    user?: User;
    isAdmin?: boolean;
  };

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
          />
        </svg>
      ),
      roles: ['admin', 'viewer'],
    },
    {
      id: 'users',
      label: 'Users Table',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
          />
        </svg>
      ),
      roles: ['admin'],
    },
    {
      id: 'charts',
      label: 'Charts',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
          />
        </svg>
      ),
      roles: ['admin', 'viewer'],
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: (
        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
          />
        </svg>
      ),
      roles: ['admin', 'viewer'],
    },
  ];

  const filteredMenuItems = menuItems.filter((item) => item.roles.includes(user?.role || ''));

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden'
          onClick={() => onNavigate(currentPage)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-30
          transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 transition-transform duration-300 ease-in-out
          w-64 bg-white border-r border-gray-200 flex flex-col
        `}>
        {/* Logo Section */}
        <div className='h-16 flex items-center justify-between px-6 border-b border-gray-200'>
          <div className='flex items-center space-x-2'>
            <div className='w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-sm'>OLE</span>
            </div>
            <span className='font-bold text-gray-900'>Nepal</span>
          </div>
        </div>

        {/* User Info */}
        <div className='p-4 border-b border-gray-200'>
          <div className='flex items-center space-x-3'>
            <img
              src={user?.avatar || '/default-avatar.png'}
              alt={user?.name || 'User'}
              className='w-10 h-10 rounded-full'
            />
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-medium text-gray-900 truncate'>{user?.name ?? 'Guest'}</p>
              <p className='text-xs text-gray-500 capitalize'>{user?.role ?? 'viewer'}</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className='flex-1 px-4 py-4 space-y-1 overflow-y-auto'>
          {filteredMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-lg
                transition-colors duration-200
                ${
                  currentPage === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }
              `}>
              {item.icon}
              <span className='font-medium text-sm'>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className='p-4 border-t border-gray-200'>
          <button
            onClick={onLogout}
            className='w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200'>
            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'
              />
            </svg>
            <span className='font-medium text-sm'>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
