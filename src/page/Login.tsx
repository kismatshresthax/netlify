import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface LoginProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onBack }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const result = login(email, password);
    if (result.success) {
      onLoginSuccess();
    } else {
      setError(result.error as any);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4'>
      <div className='max-w-md w-full'>
        <div className='bg-white rounded-2xl shadow-2xl p-6 sm:p-8'>
          {/* Back Button */}
          <button
            onClick={onBack}
            className='mb-4 text-gray-600 hover:text-gray-900 flex items-center text-sm'>
            ← Back to Home
          </button>

          {/* Header */}
          <div className='text-center mb-8'>
            <div className='inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4'>
              <svg
                className='w-8 h-8 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
                />
              </svg>
            </div>
            <h2 className='text-2xl sm:text-3xl font-bold text-gray-900'>Welcome Back</h2>
            <p className='text-gray-600 mt-2'>Sign in to your account</p>
          </div>

          {/* Error */}
          {error && (
            <div className='mb-4 p-4 bg-red-50 border border-red-200 rounded-lg'>
              <p className='text-red-600 text-sm'>{error}</p>
            </div>
          )}

          {/* Form */}
          <div className='space-y-6'>
            <div>
              <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-2'>
                Email Address
              </label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                placeholder='admin@example.com'
              />
            </div>

            <div>
              <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-2'>
                Password
              </label>
              <div className='relative'>
                <input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition'
                  placeholder='••••••••'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700'>
                  {showPassword ? (
                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21'
                      />
                    </svg>
                  ) : (
                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                      />
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className='w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition'>
              Sign In
            </button>
          </div>

          {/* Demo Credentials */}
          <div className='mt-6 p-4 bg-gray-50 rounded-lg'>
            <p className='text-xs text-gray-600 font-medium mb-2'>Demo Credentials:</p>
            <div className='space-y-1 text-xs text-gray-500'>
              <p>
                <span className='font-medium'>Admin:</span> admin@example.com / password123
              </p>
              <p>
                <span className='font-medium'>Viewer:</span> viewer@example.com / password123
              </p>
            </div>
          </div>
        </div>

        <p className='text-center text-gray-600 text-sm mt-6'>
          © 2025 OLE Nepal. All rights reserved.
        </p>
      </div>
    </div>
  );
};

// Navbar Component
interface NavbarProps {
  onToggle: () => void;
  page: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggle, page }) => {
  const { user } = useAuth();

  return (
    <div className='h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6'>
      <div className='flex items-center space-x-4'>
        <button
          onClick={onToggle}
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
        <div>
          <h1 className='text-lg sm:text-xl font-bold text-gray-900'>
            {page === 'dashboard' ? 'Dashboard' : 'Page'}
          </h1>
          <p className='text-xs text-gray-500 hidden sm:block'>
            Welcome back, {user?.name || 'User'}
          </p>
        </div>
      </div>
      <div className='flex items-center space-x-2 sm:space-x-4'>
        <button className='relative p-2 rounded-lg hover:bg-gray-100 transition-colors'>
          <svg
            className='w-5 h-5 sm:w-6 sm:h-6 text-gray-600'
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
        <img
          src={user?.avatar || '/default-avatar.png'}
          alt={user?.name || 'User'}
          className='w-8 h-8 rounded-full ring-2 ring-blue-100'
        />
      </div>
    </div>
  );
};

export default Login;
