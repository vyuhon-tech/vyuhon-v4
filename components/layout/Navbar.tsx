'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import VyuhonLogo from '@/components/ui/VyuhonLogo';

const NAV_LINKS = [
  { label: 'Services',     href: '/services' },
  { label: 'AI Platform',  href: '/ai-platform' },
  { label: 'About',        href: '/about' },
  { label: 'Insights',     href: '/insights' },
  { label: 'Careers',      href: '/careers' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 44);
    handler(); // run once on mount so state is correct immediately
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu whenever the route changes
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // The nav background flips from dark → light once the user scrolls
  const navIsDark = !scrolled;

  const navStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, height: 68,
    background: scrolled ? 'rgba(255,255,255,0.96)' : 'rgba(10,10,15,0.82)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid rgba(255,255,255,0.06)',
    boxShadow: scrolled ? '0 1px 12px rgba(0,0,0,0.06)' : 'none',
    transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
  };

  // Link colours always match the current nav background state
  const linkBase  = navIsDark ? 'rgba(255,255,255,0.62)' : 'var(--ink-soft)';
  const linkActive = navIsDark ? '#fff' : 'var(--ink)';
  const hoverBg   = navIsDark ? 'rgba(255,255,255,0.07)' : 'var(--surface)';

  const ctaStyle: React.CSSProperties = {
    fontFamily: "'Manrope',sans-serif",
    fontSize: '0.84rem',
    fontWeight: 600,
    padding: '9px 20px',
    borderRadius: 8,
    border: `1.5px solid ${navIsDark ? 'rgba(255,255,255,0.22)' : 'var(--border)'}`,
    color: navIsDark ? '#fff' : 'var(--ink)',
    transition: 'background 0.2s, border-color 0.2s',
    cursor: 'pointer',
    background: 'transparent',
    textDecoration: 'none',
  };

  return (
    <>
      <nav style={navStyle}>
        <div className="container nav-inner">
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
            <VyuhonLogo variant={scrolled ? 'light' : 'dark'} width={108} />
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            {NAV_LINKS.map(link => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: "'Manrope',sans-serif",
                    fontSize: '0.84rem',
                    fontWeight: isActive ? 600 : 500,
                    padding: '8px 14px',
                    borderRadius: 8,
                    color: isActive ? linkActive : linkBase,
                    transition: 'color .18s, background .18s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = hoverBg;
                    (e.currentTarget as HTMLElement).style.color = linkActive;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.color = isActive ? linkActive : linkBase;
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link href="/contact" style={ctaStyle}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = navIsDark ? 'rgba(255,255,255,0.08)' : 'var(--surface)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              Get in Touch
            </Link>

            {/* Hamburger — visible only on mobile via CSS */}
            <button
              className="mob-toggle"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Open menu"
              style={{ display: 'none' }} // CSS overrides to flex on mobile
            >
              <span style={{ background: navIsDark ? 'rgba(255,255,255,0.7)' : 'var(--ink)' }} />
              <span style={{ background: navIsDark ? 'rgba(255,255,255,0.7)' : 'var(--ink)' }} />
              <span style={{ background: navIsDark ? 'rgba(255,255,255,0.7)' : 'var(--ink)' }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            background: 'rgba(8,8,14,0.97)',
            backdropFilter: 'blur(20px)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 6,
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'absolute', top: 20, right: 20,
              width: 40, height: 40, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.6)', fontSize: 18,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: 'none', cursor: 'pointer',
            }}
          >✕</button>

          {[{ label: 'Home', href: '/' }, ...NAV_LINKS, { label: 'Contact', href: '/contact' }].map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize: '1.6rem', fontWeight: 800, padding: 10,
                color: pathname === link.href ? '#fff' : 'rgba(255,255,255,0.38)',
                textDecoration: 'none', transition: 'color .2s',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
