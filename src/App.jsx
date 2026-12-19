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
    <div className='relative z-0 bg-primary'>
      <SEO {...PAGE_SEO.home} />
      <header className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
        <Navbar />
        <div className='relative z-0'>
          <Home />
          <StarsCanvas />
        </div>
      </header>
      <main>
        <About />
        <Experience />
        <Tech />
        <Work />
        <Contact />
      </main>
      <footer className='max-w-7xl mx-auto px-6 sm:px-16 py-8 border-t border-tertiary text-secondary text-sm flex flex-col sm:flex-row items-center justify-between gap-4'>
        <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        <nav aria-label='Footer navigation' className='flex flex-wrap justify-center gap-6'>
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
      </footer>
    </div>
  );
}

export default App;
