import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Blog', path: '/blog' },
    { name: 'Publications', path: '/publication' },
    { name: 'Conferences', path: '/conferences' },
    { name: 'Side Projects', path: '/projects' },
    { name: 'About', path: '/about' },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-paper/85 backdrop-blur-md transition-[border-color] duration-300 border-b ${
        scrolled || mobileOpen ? 'border-border/80' : 'border-transparent'
      }`}
      aria-label="Primary"
    >
      <div className="relative">
        <div className="max-w-5xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="font-serif font-medium text-[17px] md:text-lg tracking-[-0.01em] text-ink hover:text-ink-muted transition-colors truncate max-w-[70vw] md:max-w-none"
          >
            Rodrigo da Motta Cabral-Carvalho
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[13px] tracking-[0.01em] transition-colors ${
                    isActive
                      ? 'text-ink font-medium after:absolute after:left-0 after:right-0 after:-bottom-[1px] after:h-[1.5px] after:bg-ink'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-ink hover:bg-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-ink/20"
            aria-controls="primary-mobile-menu"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div
            id="primary-mobile-menu"
            className="md:hidden border-t border-border/80 bg-paper/95 backdrop-blur-md"
          >
            <div className="max-w-5xl mx-auto px-6 py-4">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-sm py-1 transition-colors ${
                        isActive ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
