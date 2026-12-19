// Crisp lightweight inline SVG icons for skills without bundled PNG assets.
// Zero network requests and razor sharp on every Retina/mobile display.
const normalize = (s = "") => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const SVG_ICONS = {
  nextjs: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <circle cx='12' cy='12' r='11' fill='#0f172a' stroke='#e2e8f0' strokeWidth='1.2' />
      <path d='M8.2 16.5V7.8L16.8 18.6' stroke='#fff' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' fill='none' />
      <line x1='15.8' y1='7.8' x2='15.8' y2='13.2' stroke='#fff' strokeWidth='1.9' strokeLinecap='round' />
    </svg>
  ),
  materialui: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <path d='M2 5v9l4 2.4V9.8l6 3.6 6-3.6v6.6l4-2.4V5l-10 6L2 5Z' fill='#007fff' />
      <path d='M12 20l6-3.6v-3.2L12 16.8v3.2Z' fill='#0059b2' />
      <path d='M18 16.4l4-2.4v-3.2l-4 2.4v3.2Z' fill='#3399ff' />
    </svg>
  ),
  contextapi: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <circle cx='12' cy='12' r='2.6' fill='#61dafb' />
      <ellipse cx='12' cy='12' rx='9.5' ry='4.2' stroke='#61dafb' strokeWidth='1.6' />
      <ellipse cx='12' cy='12' rx='9.5' ry='4.2' stroke='#c4b5fd' strokeWidth='1.4' transform='rotate(60 12 12)' />
    </svg>
  ),
  reactquery: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <path d='M12 3a9 9 0 0 1 8.5 6' stroke='#ff4154' strokeWidth='2.2' strokeLinecap='round' />
      <path d='M20.5 15A9 9 0 0 1 12 21a9 9 0 0 1-8.5-6' stroke='#ffd94c' strokeWidth='2.2' strokeLinecap='round' />
      <path d='M3.5 9A9 9 0 0 1 12 3' stroke='#ff4154' strokeWidth='2.2' strokeLinecap='round' opacity='0.65' />
      <circle cx='12' cy='12' r='3' fill='#ff4154' />
    </svg>
  ),
  graphql: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <polygon points='12,2.5 20.2,7.2 20.2,16.8 12,21.5 3.8,16.8 3.8,7.2' stroke='#e10098' strokeWidth='1.7' strokeLinejoin='round' />
      <polygon points='12,2.5 20.2,16.8 3.8,16.8' stroke='#e10098' strokeWidth='1.4' strokeLinejoin='round' />
      {[
        [12, 2.5], [20.2, 7.2], [20.2, 16.8], [12, 21.5], [3.8, 16.8], [3.8, 7.2],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r='2.1' fill='#e10098' />
      ))}
    </svg>
  ),
  restapis: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <path d='M8 6L3 12l5 6' stroke='#00cea8' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M16 6l5 6-5 6' stroke='#38bdf8' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M14 5l-4 14' stroke='#c4b5fd' strokeWidth='2' strokeLinecap='round' />
    </svg>
  ),
  zod: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <polygon points='12,2 21,7 19,17 12,22 5,17 3,7' fill='#3068b7' />
      <path d='M7.5 8.5h9L8 15.5h8.5' stroke='#fff' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' fill='none' />
    </svg>
  ),
  nestjs: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <path d='M12 2.5c3.2 0 5.8 1.5 7 3.8-1.9-.6-3.7.3-4.6 1.9 1.6.1 3.1.9 3.9 2.3-1.6 0-3 .7-3.7 2 .8.9 1.2 2.1 1 3.4-.9-1.1-2.2-1.7-3.6-1.7-2.2 0-4.1 1.4-4.7 3.4C5.4 15.7 4 13.4 4 10.8 4 6.2 7.6 2.5 12 2.5Z' fill='#e0234e' />
      <path d='M9 17.8c1.4 2.1 3.9 3.4 6.6 3.2-1-.9-1.5-2.1-1.3-3.4-1.8.8-3.6.8-5.3.2Z' fill='#ff4d6d' />
    </svg>
  ),
  flask: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <path d='M9 3h6M10 3v6.2L5 18.2A2 2 0 0 0 6.8 21h10.4a2 2 0 0 0 1.8-2.8L14 9.2V3' stroke='#e2e8f0' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M7.2 15.5h9.6l1.7 3a1 1 0 0 1-.9 1.5H6.4a1 1 0 0 1-.9-1.5l1.7-3Z' fill='#38bdf8' opacity='0.85' />
    </svg>
  ),
  djangobasic: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <rect x='2' y='2' width='20' height='20' rx='5' fill='#092e20' stroke='#44b78b' strokeWidth='1.2' />
      <text x='12' y='15.8' textAnchor='middle' fill='#44b78b' fontSize='10.5' fontWeight='800' fontFamily='Poppins, sans-serif'>
        dj
      </text>
    </svg>
  ),
  redis: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <polygon points='12,3 22,7.5 12,12 2,7.5' fill='#dc382d' />
      <polygon points='2,12 12,16.5 22,12 22,14.5 12,19 2,14.5' fill='#a41e11' />
      <polygon points='2,16.5 12,21 22,16.5 22,18.5 12,23 2,18.5' fill='#7a140b' />
      <circle cx='12' cy='7.5' r='2' fill='#fff' opacity='0.85' />
    </svg>
  ),
  akamaicdn: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <circle cx='12' cy='12' r='9' stroke='#009bde' strokeWidth='1.8' />
      <ellipse cx='12' cy='12' rx='4.2' ry='9' stroke='#38bdf8' strokeWidth='1.4' />
      <line x1='3.5' y1='12' x2='20.5' y2='12' stroke='#009bde' strokeWidth='1.5' />
      <path d='M5.2 7.8c2.2 1.1 4.4 1.6 6.8 1.6s4.6-.5 6.8-1.6' stroke='#ff9933' strokeWidth='1.4' />
    </svg>
  ),
  jest: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <path d='M4 17c0 3 3.6 5 8 5s8-2 8-5l-2-7H6l-2 7Z' fill='#99425b' />
      <circle cx='6' cy='7' r='2.3' fill='#c21325' />
      <circle cx='12' cy='4.5' r='2.3' fill='#99425b' />
      <circle cx='18' cy='7' r='2.3' fill='#c21325' />
      <path d='M8 14c1.2 1.4 2.6 2 4 2s2.8-.6 4-2' stroke='#fff' strokeWidth='1.6' fill='none' strokeLinecap='round' />
    </svg>
  ),
  reacttestinglibrary: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <path d='M12 2.5L20 6v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3.5Z' fill='#e33332' opacity='0.92' />
      <path d='M8.5 12l2.5 2.5 4.8-5' stroke='#fff' strokeWidth='2.2' fill='none' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  ),
  sonarqube: (className) => (
    <svg viewBox='0 0 24 24' className={className} fill='none' aria-hidden='true'>
      <path d='M4 18c0-7.7 6.3-14 14-14' stroke='#4e9bcd' strokeWidth='2.2' strokeLinecap='round' />
      <path d='M8 18c0-5.5 4.5-10 10-10' stroke='#4e9bcd' strokeWidth='2' strokeLinecap='round' />
      <path d='M12 18c0-3.3 2.7-6 6-6' stroke='#4e9bcd' strokeWidth='2' strokeLinecap='round' />
      <circle cx='18' cy='18' r='2' fill='#38bdf8' />
    </svg>
  ),
  netlify: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <polygon points='12,2 22,12 12,22 2,12' fill='#00c7b7' />
      <path d='M7 12h10M12 7v10' stroke='#0e1e25' strokeWidth='1.7' strokeLinecap='round' />
      <rect x='9.8' y='9.8' width='4.4' height='4.4' rx='0.6' fill='#0e1e25' />
    </svg>
  ),
  gcp: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <path d='M15.8 9.2A5.5 5.5 0 0 0 6 10.6a4.2 4.2 0 0 0 .8 8.3h10.4a3.8 3.8 0 0 0 .8-7.5 3.6 3.6 0 0 0-2.2-2.2Z' fill='#4285f4' />
      <path d='M7 18.9h5.2v-5H8.8A3 3 0 0 0 7 18.9Z' fill='#34a853' opacity='0.85' />
      <path d='M15.8 9.2a5.5 5.5 0 0 0-5.4-3.7v4.5h5.4v-.8Z' fill='#ea4335' opacity='0.9' />
    </svg>
  ),
  jenkins: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <circle cx='12' cy='12' r='10' fill='#d33833' />
      <circle cx='12' cy='11.2' r='5.6' fill='#f5deb3' />
      <circle cx='10.2' cy='10.5' r='0.9' fill='#1e293b' />
      <circle cx='13.8' cy='10.5' r='0.9' fill='#1e293b' />
      <path d='M9.5 16.5l2.5 1.8 2.5-1.8-2.5 1-2.5-1Z' fill='#1e293b' />
      <rect x='9.5' y='18.2' width='5' height='1.6' rx='0.6' fill='#0f172a' />
    </svg>
  ),
  kubernetes: (className) => (
    <svg viewBox='0 0 24 24' className={className} aria-hidden='true'>
      <polygon points='12,2 20.6,6.8 21.8,16.5 12,22 2.2,16.5 3.4,6.8' fill='#326ce5' />
      <circle cx='12' cy='12' r='4.2' stroke='#fff' strokeWidth='1.7' fill='none' />
      <line x1='12' y1='5.5' x2='12' y2='18.5' stroke='#fff' strokeWidth='1.3' />
      <line x1='6.2' y1='9' x2='17.8' y2='15' stroke='#fff' strokeWidth='1.3' />
      <line x1='17.8' y1='9' x2='6.2' y2='15' stroke='#fff' strokeWidth='1.3' />
    </svg>
  ),
};

export const renderSkillIcon = (name, pngIcon, className = "w-8 h-8") => {
  if (pngIcon) {
    return (
      <img
        src={pngIcon}
        alt={name}
        title={name}
        loading='eager'
        className={`${className} object-contain`}
      />
    );
  }

  const key = normalize(name);
  const svgFactory = SVG_ICONS[key];
  if (svgFactory) {
    return svgFactory(className);
  }

  return (
    <span className='w-3 h-3 rounded-full bg-[#c4b5fd] inline-block' />
  );
};
