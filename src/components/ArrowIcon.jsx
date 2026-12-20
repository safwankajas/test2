// Crisp cross-platform arrow icons (avoids iOS Safari turning Unicode ↗ into a blue emoji square)
export const ArrowUpRight = ({ className = "w-3 h-3" }) => (
  <svg
    viewBox='0 0 16 16'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    className={`flex-shrink-0 ${className}`}
  >
    <path d='M4.5 11.5 11.5 4.5' />
    <path d='M6 4.5h5.5V10' />
  </svg>
);

export const ArrowRight = ({ className = "w-3 h-3" }) => (
  <svg
    viewBox='0 0 16 16'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    className={`flex-shrink-0 ${className}`}
  >
    <path d='M3.5 8h9' />
    <path d='M8.5 4 12.5 8l-4 4' />
  </svg>
);
