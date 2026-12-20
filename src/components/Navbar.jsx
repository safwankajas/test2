import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../style";
import { navLinks, siteInfo } from "../constants";
import SkeletonImg from "./SkeletonImg";

const NAV_ICONS = {
  about: "/icons/about.png",
  work: "/icons/experience.png",
  tech: "/icons/skills.png",
  contact: "/icons/contact.png",
  resume: "/icons/resume.png",
};

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById("about");
      const aboutSection = aboutEl?.closest("section") || aboutEl;
      const pastHome = aboutSection
        ? aboutSection.getBoundingClientRect().top <= 2
        : window.scrollY >= window.innerHeight;
      if (pastHome) {
        setScrolled(true);
      } else {
        setScrolled(false);
        setToggle(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <nav
      aria-label='Primary navigation'
      aria-hidden={!scrolled}
      className={`
    ${styles.paddingX} w-full flex items-center py-3.5 fixed top-0 z-20 transition-all duration-300 ${
      scrolled
        ? "translate-y-0 opacity-100 bg-primary/90 backdrop-blur-md border-b border-white/10 shadow-lg"
        : "-translate-y-full opacity-0 pointer-events-none"
    }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2 group'
          aria-label={`${siteInfo.name} home`}
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <span className='relative w-10 h-10 rounded-full p-[2px] flex-shrink-0 bg-gradient-to-br from-[#c4b5fd] via-[#7c3aed] to-[#2dd4bf] shadow-[0_6px_16px_rgba(124,58,237,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-[-4deg]'>
            <span className='relative block w-full h-full rounded-full overflow-hidden bg-[#1a1630] shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)]'>
              <SkeletonImg
                src='/icon-192.png'
                alt={`${siteInfo.name} photo`}
                width={40}
                height={40}
                wrapperClassName='w-full h-full rounded-full overflow-hidden'
                skeletonClassName='rounded-full'
                className='w-full h-full rounded-full object-cover'
              />
              {/* Subtle glossy glass arc highlight for 3D coin feel */}
              <span
                aria-hidden='true'
                className='pointer-events-none absolute -top-2 -inset-x-1 h-[52%] rounded-b-[100%] bg-gradient-to-b from-white/40 to-transparent'
              />
            </span>
          </span>
          <span className='text-white text-[18px] font-bold cursor-pointer sm:block hidden'>
            {siteInfo.shortName}
          </span>
          <span className='text-white text-[18px] font-bold cursor-pointer flex'>
            {siteInfo.lastName}
          </span>
        </Link>
        <ul className='list-none hidden sm:flex flex-row gap-10'>
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-white" : "text-secondary"
              } hover:text-white text-[16px] font-medium cursor-pointer transition-colors`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
          <li className='text-secondary hover:text-white text-[16px] font-medium cursor-pointer transition-colors'>
            <a href={siteInfo.resumePath}>Resume</a>
          </li>
        </ul>
        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <button
            type='button'
            aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={toggle}
            onClick={() => setToggle(!toggle)}
            className='w-10 h-10 flex items-center justify-center cursor-pointer active:scale-90 transition-transform'
          >
            {toggle ? (
              <span className='w-9 h-9 rounded-full bg-white/95 text-[#050816] flex items-center justify-center shadow-[0_8px_20px_rgba(145,94,255,0.4)]'>
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2.4'
                  strokeLinecap='round'
                  className='w-4 h-4'
                >
                  <line x1='6' y1='6' x2='18' y2='18' />
                  <line x1='18' y1='6' x2='6' y2='18' />
                </svg>
              </span>
            ) : (
              <SkeletonImg
                src='/icons/menu.png'
                alt=''
                width={38}
                height={38}
                wrapperClassName='w-[38px] h-[38px]'
                skeletonClassName='rounded-xl'
                className='w-[38px] h-[38px] object-contain drop-shadow-[0_6px_14px_rgba(145,94,255,0.4)]'
              />
            )}
          </button>
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } glass-modal p-2.5 absolute top-[68px] right-0 mx-4 my-1 min-w-[192px] z-10 rounded-2xl border`}
          >
            <ul className='list-none flex flex-col w-full gap-1'>
              {navLinks.map((link) => (
                <li key={link.id} className='w-full'>
                  <a
                    href={`#${link.id}`}
                    onClick={() => {
                      setToggle(false);
                      setActive(link.title);
                    }}
                    className={`${
                      active === link.title ? "text-white bg-white/10" : "text-secondary"
                    } flex items-center gap-3 px-2.5 py-2 rounded-xl font-poppins font-medium text-[14.5px] hover:text-white hover:bg-white/10 active:bg-white/15 transition-colors`}
                  >
                    {NAV_ICONS[link.id] && (
                      <SkeletonImg
                        src={NAV_ICONS[link.id]}
                        width={28}
                        height={28}
                        wrapperClassName='w-7 h-7 flex-shrink-0'
                        skeletonClassName='rounded-lg'
                        className='w-7 h-7 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]'
                      />
                    )}
                    <span>{link.title}</span>
                  </a>
                </li>
              ))}
              <li className='w-full'>
                <a
                  href={siteInfo.resumePath}
                  onClick={() => setToggle(false)}
                  className='flex items-center gap-3 px-2.5 py-2 rounded-xl font-poppins font-medium text-[14.5px] text-secondary hover:text-white hover:bg-white/10 active:bg-white/15 transition-colors'
                >
                  <SkeletonImg
                    src={NAV_ICONS.resume}
                    width={28}
                    height={28}
                    wrapperClassName='w-7 h-7 flex-shrink-0'
                    skeletonClassName='rounded-lg'
                    className='w-7 h-7 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]'
                  />
                  <span>Resume</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;