import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ASSETS } from '../../constants/assets';
import { tokens } from '../../design/tokens';

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'HERITAGE', to: '/heritage' },
  { label: 'TAGBEAT', to: '/tagbeat' },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > tokens.layout.navScrollThreshold);
  });

  return (
    <motion.header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ease-out-expo ${
        scrolled ? 'nav-glass-scrolled' : 'nav-glass'
      }`}
      initial={false}
    >
      <nav
        aria-label="Primary"
        className="section-container flex h-[5rem] items-center justify-between gap-6"
      >
        <NavLink to="/" className="shrink-0 transition-opacity hover:opacity-90">
          <img
            src={ASSETS.logo}
            alt="Tagbilaran City"
            className="h-12 w-auto object-contain drop-shadow-md md:h-14"
          />
        </NavLink>

        <ul className="flex flex-1 items-center justify-center gap-6 sm:gap-10 md:gap-14">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden w-[3.5rem] shrink-0 md:block" aria-hidden />
      </nav>
    </motion.header>
  );
}
