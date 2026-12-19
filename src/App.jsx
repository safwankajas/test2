import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, Home, About, Experience, Tech, Work, Contact, StarsCanvas, SEO } from './components';
import Terminal from './Terminal';
import { PAGE_SEO, SITE_CONFIG } from './config/siteConfig';
import { navLinks, socialLinks } from './constants';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/resume" element={<RedirectSite />} />
        <Route path="/file" element={<Terminal />} />
      </Routes>
    </BrowserRouter>
  );
};

const RedirectSite = () => {
  useEffect(() => {
    window.location.replace(SITE_CONFIG.resumePath);
  }, []);

  return (
    <main className='min-h-screen bg-primary text-white flex items-center justify-center p-6'>
      <SEO {...PAGE_SEO.resume} />
      <p>
        Redirecting to resume...{' '}
        <a href={SITE_CONFIG.resumePath} className='text-[#915eff] underline'>
          Open resume
        </a>
      </p>
    </main>
  );
};

function Index() {
  return (
    <div className='relative z-0 bg-primary overflow-x-clip'>
      <SEO {...PAGE_SEO.home} />
      <header className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
        <Navbar />
        <div className='relative z-0'>
          <Home />
          <StarsCanvas />
        </div>
      </header>

      <main className='relative z-0'>
        {/* Subtle ambient glows so glass cards shine consistently down the page */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
        >
          <div className='absolute top-[12%] -left-40 w-[520px] h-[520px] rounded-full bg-[#915eff]/10 blur-[120px]' />
          <div className='absolute top-[42%] -right-40 w-[480px] h-[480px] rounded-full bg-[#00cea8]/8 blur-[120px]' />
          <div className='absolute bottom-[8%] left-[15%] w-[520px] h-[520px] rounded-full bg-[#915eff]/10 blur-[130px]' />
        </div>

        <About />
        <Experience />
        <Tech />
        <Work />
        <Contact />
      </main>

      <footer className='border-t border-white/10 bg-[#070512]/80 backdrop-blur-md'>
        <div className='max-w-7xl mx-auto px-6 sm:px-16 py-8 flex flex-col sm:flex-row items-center justify-between gap-5'>
          <div className='text-center sm:text-left'>
            <p className='text-white font-bold text-sm tracking-tight'>
              {SITE_CONFIG.name}
            </p>
            <p className='text-secondary/75 text-xs mt-0.5'>
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
          <nav
            aria-label='Footer navigation'
            className='flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-secondary'
          >
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className='hover:text-white transition-colors'>
                {link.title}
              </a>
            ))}
            <a href={SITE_CONFIG.resumePath} className='hover:text-white transition-colors'>
              Resume
            </a>
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-white transition-colors'
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;
