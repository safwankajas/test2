import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, Home, AboutV2, Experience, TechV2, Contact, StarsCanvas, Abc, SEO, CustomCursor, Preloader } from './components';
import Terminal from './Terminal';
import { PAGE_SEO, SITE_CONFIG } from './config/siteConfig';
import { navLinks, socialLinks } from './constants';

const App = () => {
  return (
    <BrowserRouter>
      <CustomCursor />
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
      {/* Non-blocking visual preloader rendered ABOVE the full SEO DOM,
          fading out smoothly once page & 3D avatar are ready */}
      <Preloader />
      {/* Combined Home + AboutV2 scroll range so on desktop (lg+) the 3D avatar
          stays pinned through Home -> Overview and then scrolls UP naturally with
          the Overview section (never fading/hiding), returning right back when
          scrolling up. On mobile/tablet (< lg), it stays strictly in top 100svh. */}
      <div className='relative'>
        <div className='pointer-events-none absolute inset-0'>
          <div className='relative h-[100svh] lg:sticky lg:top-0 lg:h-screen lg:h-[100lvh] z-[5] pointer-events-none transform-gpu overflow-hidden'>
            <Abc />
          </div>
        </div>

        <header className='relative bg-primary lg:bg-hero-pattern lg:bg-cover lg:bg-no-repeat lg:bg-center'>
          <Navbar />
          <div className='relative'>
            <Home />
            <StarsCanvas />
          </div>
          {/* Seamless fade dissolving hero background & stars into #050816 */}
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[2] bg-gradient-to-b from-transparent via-[#050816]/70 to-[#050816]'
          />
        </header>

        {/* Using AboutV2 (tear-off flyer); original <About /> kept intact in components/About.jsx */}
        <AboutV2 />
      </div>

      <main className='relative z-10'>
        {/* Subtle ambient glows so glass cards shine consistently down the page */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
        >
          <div className='absolute top-[12%] -left-40 w-[520px] h-[520px] rounded-full bg-[#915eff]/10 blur-[120px]' />
          <div className='absolute top-[42%] -right-40 w-[480px] h-[480px] rounded-full bg-[#00cea8]/8 blur-[120px]' />
          <div className='absolute bottom-[8%] left-[15%] w-[520px] h-[520px] rounded-full bg-[#915eff]/10 blur-[130px]' />
        </div>

        <Experience />
        {/* Using TechV2 (interactive glass folders); original <Tech /> kept intact in components/Tech.jsx */}
        <TechV2 />
        {/* Projects section temporarily hidden — re-enable <Work /> when ready */}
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
