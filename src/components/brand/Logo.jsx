import { useId } from 'react';
import { Link } from 'react-router-dom';

export function LogoMark({ className = 'h-9 w-9' }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset=".5" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="38" y1="10" x2="10" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F472B6" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect x=".5" y=".5" width="47" height="47" rx="12" fill="#0A0A12" stroke="rgb(255 255 255 / .1)" />
      <path d="M13 13 35 35" stroke={`url(#${id}a)`} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M35 13 27.6 20.4M20.4 27.6 13 35" stroke={`url(#${id}b)`} strokeWidth="6.5" strokeLinecap="round" />
      <rect x="21.2" y="21.2" width="5.6" height="5.6" rx="1" transform="rotate(45 24 24)" fill="#fff" />
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="SpectraXAI home">
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-90" />
      <span className="font-display text-xl font-semibold tracking-tight text-white">
        Spectra<span className="text-spectrum animate-spectrum">XAI</span>
      </span>
    </Link>
  );
}
