import React,{useEffect,useState} from 'react'
import { Link } from 'react-router-dom';
import {styles} from "../style";
import {navLinks, siteInfo} from "../constants";
import {logo,menu,close} from "../assets"
const Navbar = () => {
  const [active,setActive]=useState("");
  const [toggle,setToggle]=useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label='Primary navigation'
      className={`
    ${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 ${
      scrolled ? "bg-primary" : "bg-transparent"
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
            src={logo}
            alt={`${siteInfo.name} logo`}
            className='hover:animate-pulse w-9 h-9 object-contain'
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