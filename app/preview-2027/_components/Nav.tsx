'use client';

import { useState } from 'react';
import Icon from './Icon';
import { CALENDLY } from './content';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#engagements', label: 'Engagements' },
  { href: '#about', label: 'About' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-amber text-ink-950">
        <p className="container-x py-2 text-center t-small font-medium">
          Design prototype<span className="hidden sm:inline">. Copy is draft from the positioning strategy</span>. Items marked <span className="tbc-tag !bg-ink-950 !text-amber">TBC</span> need confirmation.
        </p>
      </div>
      <header className="sticky top-0 z-50 border-b border-ink-700 bg-ink-950">
        <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
          <a href="#top" className="flex items-center" aria-label="MTechSolutions home">
            {/* Placeholder: the supplied logo shown in white. A proper reversed logo file is needed. */}
            <img src="/logo.png" alt="MTechSolutions" className="h-6 w-auto brightness-0 invert" />
          </a>
          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[0.9375rem] text-fg-muted transition-colors hover:text-fg">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Book a call
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-fg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
            </button>
          </div>
        </nav>
        {open && (
          <div id="mobile-menu" className="border-t border-ink-700 bg-ink-950 lg:hidden">
            <ul className="container-x flex flex-col py-2">
              {links.map((l) => (
                <li key={l.href} className="border-b border-ink-700 last:border-0">
                  <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center justify-between text-lg text-fg">
                    {l.label}
                    <Icon name="arrow-right" className="h-5 w-5 text-fg-subtle" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="container-x pb-6">
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg w-full">
                Book a 30-minute architecture call
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
