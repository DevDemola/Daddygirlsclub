import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import '../styles.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programmes', label: 'Our Programmes' },
  { to: '/impact', label: 'Our Impact' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const desktopViewport = window.matchMedia('(min-width: 1024px)');
    const closeMenuOnDesktop = () => {
      if (desktopViewport.matches) setMenuOpen(false);
    };

    closeMenuOnDesktop();
    desktopViewport.addEventListener('change', closeMenuOnDesktop);
    return () => desktopViewport.removeEventListener('change', closeMenuOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const targets = document.querySelectorAll('main section, main article');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    targets.forEach((target) => {
      target.classList.add('motion-reveal');
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove('motion-reveal', 'motion-in-view'));
    };
  }, [location.pathname]);

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col">
      <div className="bg-light-secondary text-light-on-secondary py-2 px-gutter-lg text-center">
        <NavLink to="/impact" className="inline-flex items-center justify-center gap-gutter-sm font-label text-label-md uppercase hover:underline">
          <span>Daddy's Girls Club - Associated with Girls Beyond Reach Education Foundation</span>
          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">arrow_forward</span>
        </NavLink>
      </div>

      <header className="sticky top-4 z-50 w-full px-gutter-md md:px-gutter-xl mt-gutter-md">
        <nav aria-label="Primary Navigation" className="mobile-menu-bar mx-auto max-w-6xl rounded-full bg-light-surface border border-light-outline-variant/50 shadow-lg px-gutter-md py-2.5 flex items-center justify-between gap-gutter-md">
          <NavLink to="/" className="flex items-center gap-gutter-sm shrink-0">
            <img src="/assets/logo.png" alt="Girls Beyond Reach Education Foundation Emblem" className="h-9 w-9 object-contain" />
            <span className="font-headline text-title-md text-light-primary whitespace-nowrap">Daddy's Girls Club</span>
          </NavLink>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-state-change ${
                      isActive
                        ? 'bg-light-secondary-container text-light-secondary'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <NavLink to="/donate" className="hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary">
                <span className="material-symbols-outlined text-body-md" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">paid</span>
                <span>Donate</span>
            </NavLink>
            <button
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-primary"
                onClick={() => setMenuOpen((open) => !open)}
            >
                <span className="material-symbols-outlined" aria-hidden="true">{menuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="mobile-menu-overlay lg:hidden flex flex-col gap-gutter-xs">
            <button type="button" className="mobile-menu-close" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
            {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2.5 font-label text-label-lg ${
                      isActive ? 'bg-light-secondary-container text-light-secondary' : 'text-light-on-surface'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
            ))}
            <NavLink to="/donate" onClick={() => setMenuOpen(false)} className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-lg py-3 font-label text-label-lg text-light-on-primary">
                Donate
            </NavLink>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-deep-indigo text-light-on-primary pt-section-md pb-gutter-xl border-t border-dark-outline/20">
        <div className="mx-auto max-w-7xl px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-section-sm">
            <div className="flex flex-col gap-gutter-md">
              <NavLink to="/" className="flex items-center gap-gutter-sm">
                <img src="/assets/logo.png" alt="" className="h-10 w-10 object-contain" />
                <span className="font-headline text-title-md text-light-on-primary">Daddy's Girls Club</span>
              </NavLink>
              <p className="font-body text-body-sm text-indigo-tint">
                Associated with Girls Beyond Reach Education Foundation, supporting girls through education, mentorship, and leadership.
              </p>
            </div>
            <div className="flex flex-col items-start gap-gutter-sm">
              <h2 className="font-headline text-title-md text-warm-gold">Explore</h2>
              {links.slice(0, 4).map((link) => (
                <NavLink key={link.to} to={link.to} className="font-body text-body-sm text-indigo-tint hover:text-light-on-primary">
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="flex flex-col items-start gap-gutter-sm">
              <h2 className="font-headline text-title-md text-warm-gold">Get Involved</h2>
              <NavLink to="/get-involved" className="font-body text-body-sm text-indigo-tint hover:text-light-on-primary">Volunteer or Partner</NavLink>
              <NavLink to="/donate" className="font-body text-body-sm text-indigo-tint hover:text-light-on-primary">Donate</NavLink>
              <NavLink to="/contact" className="font-body text-body-sm text-indigo-tint hover:text-light-on-primary">Contact Us</NavLink>
            </div>
            <div className="flex flex-col items-start gap-gutter-sm">
              <h2 className="font-headline text-title-md text-warm-gold">Our Mission</h2>
              <p className="font-body text-body-sm text-indigo-tint">
                Helping girls access opportunity, grow their confidence, and lead in their communities.
              </p>
            </div>
          </div>
          <div className="border-t border-dark-outline/30 pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-indigo-tint">© 2026 Daddy's Girls Club. Associated with Girls Beyond Reach Education Foundation.</p>
            <a
              href="https://wa.me/2348158411808"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact via WhatsApp about website design"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-warm-gold hover:underline"
            >
              Website Design
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chat</span>
            </a>
            <a href="#top" className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-warm-gold hover:underline">
              Back to Top <span className="material-symbols-outlined text-body-sm" aria-hidden="true">north</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
