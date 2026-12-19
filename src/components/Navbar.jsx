import React,{useEffect,useState} from 'react'
import { Link } from 'react-router-dom';
import {styles} from "../style";
import {navLinks, siteInfo} from "../constants";
import {menu,close} from "../assets"
const Navbar = () => {
  const [active,setActive]=useState("");
  const [toggle,setToggle]=useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const mainEl = document.querySelector("main");
      const pastHome = mainEl
        ? mainEl.getBoundingClientRect().top <= 2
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
    ${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-20 transition-all duration-300 ${
      scrolled
        ? "translate-y-0 opacity-100 bg-primary/90 backdrop-blur-md border-b border-white/10 shadow-lg"
        : "-translate-y-full opacity-0 pointer-events-none"
    }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          aria-label={`${siteInfo.name} home`}
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img
            src='/icon-192.png'
            alt={`${siteInfo.name} logo`}
            width={36}
            height={36}
            className='hover:animate-pulse w-9 h-9 rounded-full object-cover'
          />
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
              } hover:text-white text-[18px] font-medium cursor-pointer hover:animate-pulse`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
          <li className='text-secondary hover:text-white text-[18px] font-medium cursor-pointer hover:animate-pulse'>
            <a href={siteInfo.resumePath}>Resume</a>
          </li>
        </ul>
        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <button
            type='button'
            aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={toggle}
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              className='w-[28px] h-[28px] object-contain cursor-pointer'
              alt=''
            />
          </button>
          <div
            className={`${!toggle ? 'hidden' : 'flex'} p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className='list-none flex flex-col justify-end items-start gap-4'>
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? "text-white" : "text-secondary"
                  } font-poppins font-medium cursor-pointer text-[16px]`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(link.title);
                  }}
                >
                  <a href={`#${link.id}`}>{link.title}</a>
                </li>
              ))}
              <li
                className='text-secondary font-poppins font-medium cursor-pointer text-[16px]'
                onClick={() => setToggle(!toggle)}
              >
                <a href={siteInfo.resumePath}>Resume</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar