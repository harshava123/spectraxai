import { Link } from 'react-router-dom';
import logoLight from '../../assets/images/logo.png';
import logoDark from '../../assets/images/logo-on-dark.png';
import logoMark from '../../assets/images/logo-mark.png';

export function LogoMark({ className = 'h-9 w-9' }) {
  return <img src={logoMark} alt="" className={`object-contain ${className}`} />;
}

export default function Logo({ className = '', onDark = false, onLight = false }) {
  return (
    <Link to="/" className={`group flex shrink-0 items-center ${className}`} aria-label="SpectraX AI home">
      {onLight ? (
        <img src={logoLight} alt="SpectraX AI" className="h-7 w-auto max-w-[9.5rem] sm:h-9 sm:max-w-none" />
      ) : onDark ? (
        <img src={logoDark} alt="SpectraX AI" className="h-8 w-auto sm:h-9" />
      ) : (
        <>
          <img src={logoDark} alt="SpectraX AI" className="h-7 w-auto max-w-[9.5rem] light:hidden sm:h-9 sm:max-w-none" />
          <img src={logoLight} alt="SpectraX AI" className="hidden h-7 w-auto max-w-[9.5rem] light:block sm:h-9 sm:max-w-none" />
        </>
      )}
    </Link>
  );
}
