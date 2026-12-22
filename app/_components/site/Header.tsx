'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from '../ui/Icon';
import Logo from '../ui/Logo';
import { MAIN_NAV, SERVICE_NAV, SITE } from '../../_lib/site';

export default function Header() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close the services menu on Escape (returning focus to its button) or a click outside it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setServicesOpen(false);
      servicesButton.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [servicesOpen]);

  // Close the mobile menu on Escape and return focus to its button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-700 bg-ink-950 text-fg">
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" className="flex items-center" aria-label="MTechSolutions home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {MAIN_NAV.map((item) =>
            item.children ? (
              <li
                key={item.label}
                ref={servicesRef}
                className="relative"
                onBlur={(e) => {
                  // Close when keyboard focus moves on to something outside the menu.
                  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
                }}
              >
                <button
                  ref={servicesButton}
                  type="button"
                  className={`flex items-center gap-1 text-[0.9375rem] transition-colors hover:text-fg ${pathname.startsWith('/services/') ? 'text-fg' : 'text-fg-muted'}`}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((o) => !o)}
                >
                  {item.label}
                  <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M5 8l5 5 5-5" /></svg>
                </button>
                {servicesOpen && (
                  <ul id="services-menu" className="absolute left-1/2 top-full mt-4 w-80 -translate-x-1/2 rounded-[10px] border border-ink-700 bg-ink-900 p-2 shadow-2xl">
                    {[{ href: '/services/', label: 'All services' }, ...item.children].map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={() => setServicesOpen(false)}
                          aria-current={pathname === c.href ? 'page' : undefined}
                          className="block rounded-md px-3 py-2.5 text-[0.9375rem] text-fg-muted hover:bg-ink-850 hover:text-fg aria-[current=page]:text-fg"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                  className="text-[0.9375rem] text-fg-muted transition-colors hover:text-fg aria-[current=page]:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Book a call<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-fg lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <Icon name={menuOpen ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          // Links to the current page do not change the pathname, so close on any link click.
          onClick={(e) => (e.target as Element).closest('a') && setMenuOpen(false)}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-700 bg-ink-950 lg:hidden">
          <ul className="container-x flex flex-col py-2">
            <li className="border-b border-ink-700 py-3">
              <Link href="/services/" className="t-eyebrow text-fg-subtle hover:text-fg">Services</Link>
              <ul className="mt-2">
                {SERVICE_NAV.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} aria-current={pathname === c.href ? 'page' : undefined} className="flex min-h-12 items-center justify-between text-[1.0625rem] text-fg">
                      {c.label}
                      <Icon name="arrow-right" className="h-5 w-5 text-fg-subtle" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {MAIN_NAV.filter((i) => !i.children).map((item) => (
              <li key={item.href} className="border-b border-ink-700 last:border-0">
                <Link href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined} className="flex min-h-14 items-center justify-between text-lg text-fg">
                  {item.label}
                  <Icon name="arrow-right" className="h-5 w-5 text-fg-subtle" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x pb-6">
            <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg w-full">
              Book a 30-minute architecture call<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

