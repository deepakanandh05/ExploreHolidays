import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, site } from '../../data/site';
import Container from '../ui/Container';
import Logo from './Logo';
import { cn } from '../../lib/cn';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/95 backdrop-blur-xl transition-all duration-300',
        scrolled ? 'border-line shadow-card' : 'border-transparent'
      )}
    >
      <Container size="wide">
        <div
          className={cn(
            'flex items-center gap-10 transition-all duration-300',
            scrolled ? 'h-[74px]' : 'h-[92px]'
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-2 xl:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-sm px-4 py-2.5 text-[15.5px] font-semibold transition-colors duration-200',
                    isActive
                      ? 'text-ink'
                      : 'text-muted hover:bg-brand/15 hover:text-ink'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-x-2 -bottom-0.5 h-[3px] rounded-full bg-brand"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            {/* Brand gold on ink — the logo's own pairing, so the one loud
                thing in the header still reads as ExploreKey. */}
            <motion.a
              href={site.phoneHref}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hidden items-center gap-2 rounded-full bg-brand px-5 py-3 text-[14px] font-bold text-ink shadow-gold transition-colors hover:bg-brand-600 sm:inline-flex"
            >
              <Phone size={15} />
              {site.phone}
            </motion.a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-brand hover:bg-brand/15 xl:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-white xl:hidden"
          >
            <Container>
              <div className="max-h-[70vh] overflow-y-auto py-5">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-sm px-4 py-3 font-display text-lg font-bold transition-colors',
                          isActive
                            ? 'bg-brand text-ink'
                            : 'text-ink hover:bg-brand/15'
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={site.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-ink shadow-gold"
                  >
                    <Phone size={15} />
                    {site.phone}
                  </a>
                  <a
                    href={site.phoneAltHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink"
                  >
                    <Phone size={15} />
                    {site.phoneAlt}
                    <span className="text-[12px] font-medium text-muted">
                      {site.phoneAltLabel}
                    </span>
                  </a>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
