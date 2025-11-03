import React, { useState, useEffect, type ReactNode } from 'react';

// ----------- SummaryCard Component -----------
interface SummaryCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: ReactNode;
  color: 'blue' | 'green' | 'purple' | 'orange';
  isLoading: boolean;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  change,
  icon,
  color,
  isLoading,
}) => {
  const colorClasses: Record<SummaryCardProps['color'], string> = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  if (isLoading) {
    return (
      <div className='bg-white rounded-xl p-6 shadow-sm border border-gray-100 animate-pulse'>
        <div className='flex items-center justify-between'>
          <div className='flex-1'>
            <div className='h-4 bg-gray-200 rounded w-1/2 mb-2'></div>
            <div className='h-8 bg-gray-200 rounded w-3/4 mb-2'></div>
            <div className='h-3 bg-gray-200 rounded w-1/3'></div>
          </div>
          <div className={`w-12 h-12 rounded-lg ${colorClasses[color]}`}></div>
        </div>
      </div>
    );
  }

  const isPositive = change >= 0;

  return (
    <div className='bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow'>
      <div className='flex items-center justify-between'>
        <div className='flex-1'>
          <p className='text-sm text-gray-600 font-medium mb-1'>{title}</p>
          <h3 className='text-3xl font-bold text-gray-900 mb-2'>{value}</h3>
          <div className='flex items-center space-x-1'>
            <span
              className={`flex items-center text-xs font-medium ${
                isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
              {isPositive ? (
                <svg className='w-3 h-3 mr-1' fill='currentColor' viewBox='0 0 20 20'>
                  <path
                    fillRule='evenodd'
                    d='M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z'
                    clipRule='evenodd'
                  />
                </svg>
              ) : (
                <svg className='w-3 h-3 mr-1' fill='currentColor' viewBox='0 0 20 20'>
                  <path
                    fillRule='evenodd'
                    d='M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z'
                    clipRule='evenodd'
                  />
                </svg>
              )}
              {Math.abs(change)}%
            </span>
            <span className='text-xs text-gray-500'>vs last month</span>
          </div>
        </div>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

// ----------- Dashboard Component -----------
interface Stats {
  totalUsers: number;
  activeProjects: number;
  completionRate: number;
  revenue: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        totalUsers: 10,
        activeProjects: 24,
        completionRate: 87,
        revenue: 45280,
      });
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const cards: SummaryCardProps[] = [
    {
      title: 'Total Users',
      value: stats?.totalUsers ?? 0,
      change: 12.5,
      color: 'blue',
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
          />
        </svg>
      ),
      isLoading,
    },
    {
      title: 'Active Projects',
      value: stats?.activeProjects ?? 0,
      change: 8.2,
      color: 'green',
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
          />
        </svg>
      ),
      isLoading,
    },
    {
      title: 'Completion Rate',
      value: `${stats?.completionRate ?? 0}%`,
      change: 5.8,
      color: 'purple',
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
          />
        </svg>
      ),
      isLoading,
    },
    {
      title: 'Total Revenue',
      value: `$${stats?.revenue?.toLocaleString() ?? 0}`,
      change: -2.4,
      color: 'orange',
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
          />
        </svg>
      ),
      isLoading,
    },
  ];

  // Activity & Actions arrays (typed inline)
  const activities = [
    { action: 'New user registered', time: '2 minutes ago', icon: '👤', color: 'blue' },
    { action: 'Project completed', time: '1 hour ago', icon: '✅', color: 'green' },
    { action: 'Report generated', time: '3 hours ago', icon: '📊', color: 'purple' },
    { action: 'Payment received', time: '5 hours ago', icon: '💰', color: 'orange' },
  ] as const;

  const actions = [
    { label: 'Add User', icon: '➕', color: 'blue' },
    { label: 'Generate Report', icon: '📄', color: 'green' },
    { label: 'View Analytics', icon: '📈', color: 'purple' },
    { label: 'Settings', icon: '⚙️', color: 'orange' },
  ] as const;

  const colorMap: Record<'blue' | 'green' | 'purple' | 'orange', string> = {
    blue: 'bg-blue-100',
    green: 'bg-green-100',
    purple: 'bg-purple-100',
    orange: 'bg-orange-100',
  };

  return (
    <div className='p-6'>
      {/* Stats Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
        {cards.map((card, index) => (
          <SummaryCard key={index} {...card} />
        ))}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Activity Feed */}
        <div className='bg-white rounded-xl p-6 shadow-sm border border-gray-100'>
          <h3 className='text-lg font-bold text-gray-900 mb-4'>Recent Activity</h3>
          <div className='space-y-4'>
            {activities.map((item, index) => (
              <div
                key={index}
                className='flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors'>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${colorMap[item.color]}`}>
                  {item.icon}
                </div>
                <div className='flex-1'>
                  <p className='text-sm font-medium text-gray-900'>{item.action}</p>
                  <p className='text-xs text-gray-500'>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className='bg-white rounded-xl p-6 shadow-sm border border-gray-100'>
          <h3 className='text-lg font-bold text-gray-900 mb-4'>Quick Actions</h3>
          <div className='grid grid-cols-2 gap-4'>
            {actions.map((action, index) => (
              <button
                key={index}
                className={`p-4 rounded-lg transition-colors text-center ${
                  action.color === 'blue'
                    ? 'bg-blue-50 hover:bg-blue-100'
                    : action.color === 'green'
                      ? 'bg-green-50 hover:bg-green-100'
                      : action.color === 'purple'
                        ? 'bg-purple-50 hover:bg-purple-100'
                        : 'bg-orange-50 hover:bg-orange-100'
                }`}>
                <div className='text-2xl mb-2'>{action.icon}</div>
                <p className='text-sm font-medium text-gray-700'>{action.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
