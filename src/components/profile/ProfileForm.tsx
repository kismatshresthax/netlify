import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { user, isAdmin } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+977 98XXXXXXXX',
    location: 'Pokhara, Nepal',
    bio: 'Passionate about technology and education. Working to make a difference in the community.',
    company: 'OLE Nepal',
  });

  const isViewerRole = !isAdmin;

  const handleChange = (e: any) => {
    if (!isViewerRole) {
      setProfileData({
        ...profileData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleSave = () => {
    if (!isViewerRole) {
      setIsEditing(false);
      // In real app, save to backend
    }
  };

  return (
    <div className='p-6'>
      <div className=' mx-auto'>
        <div className='mb-6'>
          <h2 className='text-2xl font-bold text-gray-900 mb-2'>Profile Settings</h2>
          <p className='text-gray-600'>Manage your account information</p>
        </div>

        {/* Viewer Role Notice */}
        {isViewerRole && (
          <div className='mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start space-x-3'>
            <svg className='w-5 h-5 text-yellow-600 mt-0.5' fill='currentColor' viewBox='0 0 20 20'>
              <path
                fillRule='evenodd'
                d='M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z'
                clipRule='evenodd'
              />
            </svg>
            <div>
              <p className='text-sm font-medium text-yellow-800'>Read-Only Access</p>
              <p className='text-sm text-yellow-700'>
                You have viewer permissions and cannot edit profile information.
              </p>
            </div>
          </div>
        )}

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Profile Card */}
          <div className='lg:col-span-1'>
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
              <div className='text-center'>
                <div className='relative inline-block'>
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className='w-32 h-32 rounded-full mx-auto mb-4 ring-4 ring-blue-100'
                  />
                  {!isViewerRole && (
                    <button className='absolute bottom-4 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors'>
                      <svg
                        className='w-5 h-5'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'>
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z'
                        />
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M15 13a3 3 0 11-6 0 3 3 0 016 0z'
                        />
                      </svg>
                    </button>
                  )}
                </div>
                <h3 className='text-xl font-bold text-gray-900 mb-1'>{profileData.name}</h3>
                <p className='text-sm text-gray-500 mb-2 capitalize'>{user?.role} Role</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    isAdmin ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                  {isAdmin ? 'Full Access' : 'Read Only'}
                </span>
              </div>

              <div className='mt-6 space-y-3'>
                <div className='flex items-center space-x-3 text-sm text-gray-600'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                    />
                  </svg>
                  <span className='truncate'>{profileData.email}</span>
                </div>
                <div className='flex items-center space-x-3 text-sm text-gray-600'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                  </svg>
                  <span>{profileData.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details Form */}
          <div className='lg:col-span-2'>
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-lg font-bold text-gray-900'>Personal Information</h3>
                {!isViewerRole && (
                  <button
                    onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                    className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium'>
                    {isEditing ? 'Save Changes' : 'Edit Profile'}
                  </button>
                )}
              </div>

              <div className='space-y-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Full Name
                    </label>
                    <input
                      type='text'
                      name='name'
                      value={profileData.name}
                      onChange={handleChange}
                      disabled={!isEditing || isViewerRole}
                      className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Email Address
                    </label>
                    <input
                      type='email'
                      name='email'
                      value={profileData.email}
                      onChange={handleChange}
                      disabled={!isEditing || isViewerRole}
                      className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
                    />
                  </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                      Phone Number
                    </label>
                    <input
                      type='tel'
                      name='phone'
                      value={profileData.phone}
                      onChange={handleChange}
                      disabled={!isEditing || isViewerRole}
                      className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Location</label>
                    <input
                      type='text'
                      name='location'
                      value={profileData.location}
                      onChange={handleChange}
                      disabled={!isEditing || isViewerRole}
                      className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
                    />
                  </div>
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>Company</label>
                  <input
                    type='text'
                    name='company'
                    value={profileData.company}
                    onChange={handleChange}
                    disabled={!isEditing || isViewerRole}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>Bio</label>
                  <textarea
                    name='bio'
                    value={profileData.bio}
                    onChange={handleChange}
                    disabled={!isEditing || isViewerRole}
                    rows={4}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed resize-none'
                  />
                </div>
              </div>

              {isEditing && !isViewerRole && (
                <div className='mt-6 flex justify-end space-x-3'>
                  <button
                    onClick={() => setIsEditing(false)}
                    className='px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors'>
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'>
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
