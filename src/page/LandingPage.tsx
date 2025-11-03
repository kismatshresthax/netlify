import React from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className='min-h-screen bg-white'>
      {/* Navigation */}
      <nav className='fixed w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center space-x-2'>
              <div className='w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center'>
                <span className='text-white font-bold text-lg'>A</span>
              </div>
              <span className='text-xl font-bold text-gray-900'>Awwwsome.</span>
            </div>
            <div className='hidden md:flex items-center space-x-8'>
              <a href='#home' className='text-gray-600 hover:text-purple-600 transition'>
                Home
              </a>
              <a href='#about' className='text-gray-600 hover:text-purple-600 transition'>
                About us
              </a>
              <a href='#services' className='text-gray-600 hover:text-purple-600 transition'>
                Services
              </a>
              <a href='#news' className='text-gray-600 hover:text-purple-600 transition'>
                News
              </a>
              <button
                onClick={onGetStarted}
                className='bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition'>
                Contact
              </button>
            </div>
            <button className='md:hidden p-2'>
              <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 6h16M4 12h16M4 18h16'
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='pt-24 pb-12 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid md:grid-cols-2 gap-8 items-center'>
            <div className='space-y-6'>
              <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight'>
                We do the work you stay focused on your customers.
              </h1>
              <p className='text-gray-600 text-lg'>
                Focus on what matters most – your customers. We handle the rest with cutting-edge
                technology and seamless integration to help you scale.
              </p>
              <div className='flex flex-wrap gap-4'>
                <button
                  onClick={onGetStarted}
                  className='bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition font-medium'>
                  Getting Started
                </button>
                <button className='bg-gray-100 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-200 transition font-medium'>
                  About Us
                </button>
              </div>
            </div>
            <div className='relative'>
              <div className='relative z-10'>
                <img
                  src='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop'
                  alt='Professional'
                  className='w-full max-w-md mx-auto rounded-2xl'
                />
                <div className='absolute top-10 -left-4 bg-purple-600 text-white p-4 rounded-2xl shadow-xl max-w-[200px]'>
                  <div className='flex space-x-2'>
                    <div className='w-2 h-2 bg-white rounded-full'></div>
                    <div className='w-2 h-2 bg-white rounded-full'></div>
                    <div className='w-2 h-2 bg-white rounded-full'></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id='services' className='py-16 px-4 sm:px-6 lg:px-8 bg-gray-50'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-3xl sm:text-4xl font-bold text-center mb-12'>What we do</h2>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {[
              {
                icon: '🌐',
                title: 'Web Application',
                desc: 'Modern responsive business solutions for modern businesses',
              },
              { icon: '🔍', title: 'SEO', desc: 'Let the world know you can be found online' },
              {
                icon: '🎮',
                title: 'Game Development',
                desc: 'Entertain young, both perfect targeted',
              },
              {
                icon: '🤖',
                title: 'IoT / AI /Robotic',
                desc: 'Automated industries technologies via made life easier',
              },
            ].map((service, i) => (
              <div
                key={i}
                className='bg-white p-6 rounded-2xl text-center hover:shadow-lg transition'>
                <div className='text-4xl mb-4'>{service.icon}</div>
                <h3 className='font-bold text-lg mb-2'>{service.title}</h3>
                <p className='text-gray-600 text-sm'>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id='news' className='py-16 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold mb-4'>Blog</h2>
            <p className='text-gray-600'>
              Insights, thoughts, musings on tech, marketing, design, news tools and of authors.
            </p>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8'>
            {[
              {
                img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
                title: "Loantrika's Website Launch",
                date: 'November 27 . 4 min read',
              },
              {
                img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
                title: 'How we helped an Orthopedic Practice increase ROI traffic',
                date: 'October 18 . 3 min read',
              },
              {
                img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=300&fit=crop',
                title: 'The Increasing Importance of Web Accessibility',
                date: 'July 22 . 4 min read',
              },
            ].map((post, i) => (
              <div
                key={i}
                className='bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition'>
                <img src={post.img} alt={post.title} className='w-full h-48 object-cover' />
                <div className='p-6'>
                  <p className='text-sm text-gray-500 mb-2'>{post.date}</p>
                  <h3 className='font-bold text-lg mb-4'>{post.title}</h3>
                  <button className='text-purple-600 font-medium hover:underline'>
                    Read more →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className='text-center mt-8'>
            <button className='bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition'>
              View all
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8'>
            <div>
              <h4 className='font-bold text-lg mb-4'>Awwwsome.</h4>
              <p className='text-gray-400 text-sm'>Our team was shaped amazing web experiences.</p>
            </div>
            <div>
              <h5 className='font-bold mb-4'>ABOUT US</h5>
              <ul className='space-y-2 text-gray-400 text-sm'>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Works
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Branding
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className='font-bold mb-4'>CUSTOMERS</h5>
              <ul className='space-y-2 text-gray-400 text-sm'>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Industry
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Pages
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className='font-bold mb-4'>SUPPORT</h5>
              <ul className='space-y-2 text-gray-400 text-sm'>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Resources
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-white transition'>
                    Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='border-t border-gray-800 pt-8 text-center text-gray-400 text-sm'>
            <p>© 2025 Awwwsome.design inc</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage;
