import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';

const variants = ['cube', 'sphere', 'torus', 'prism', 'orbit'];

function Cube() {
  return (
    <div className="model-cube">
      <span className="face front" />
      <span className="face back" />
      <span className="face left" />
      <span className="face right" />
      <span className="face top" />
      <span className="face bottom" />
    </div>
  );
}

function Sphere() {
  return <div className="model-sphere" />;
}

function Torus() {
  return (
    <div className="model-torus">
      <span />
    </div>
  );
}

function Prism() {
  return (
    <div className="model-prism">
      <span className="prism-face a" />
      <span className="prism-face b" />
      <span className="prism-face c" />
    </div>
  );
}

function Orbit() {
  return (
    <div className="model-orbit">
      <span className="orbit-core" />
      <span className="orbit-ring" />
      <span className="orbit-dot" />
    </div>
  );
}

function Model({ type }) {
  if (type === 'sphere') return <Sphere />;
  if (type === 'torus') return <Torus />;
  if (type === 'prism') return <Prism />;
  if (type === 'orbit') return <Orbit />;
  return <Cube />;
}

function Scene({ index }) {
  const primary = variants[index % variants.length];
  const secondary = variants[(index + 2) % variants.length];
  const alignRight = index % 2 === 0;

  return (
    <div className="section-models" aria-hidden="true">
      <div className={`section-model ${alignRight ? 'is-right' : 'is-left'}`} style={{ animationDelay: `${(index % 5) * 0.35}s` }}>
        <Model type={primary} />
      </div>
      <div className={`section-model is-small ${alignRight ? 'is-left' : 'is-right'}`} style={{ animationDelay: `${(index % 4) * 0.45}s` }}>
        <Model type={secondary} />
      </div>
    </div>
  );
}

export default function SectionMotion() {
  const { pathname } = useLocation();
  const [hosts, setHosts] = useState([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHosts([...document.querySelectorAll('main section:not(.hero-surface)')].filter((section) => !section.querySelector('.home-sticky-stage')));
    }, 40);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return hosts.map((host, index) => createPortal(<Scene index={index} />, host, `${pathname}-${index}`));
}
