'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Guías', href: '/guides' },
  { label: 'Recorrido', href: '/activity' },
  { label: 'Contacto', href: '/contacto' },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Cerrar el menú móvil al presionar Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-[var(--color-purple)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Marca Pasito + Alpi */}
          <Link
            href="/"
            className="inline-flex items-center gap-3  rounded-xl py-1 pr-2"
            onClick={() => setMenuOpen(false)}
          >
            <div
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-md overflow-hidden shrink-0 bg-[var(--color-lavender)]"
              aria-hidden="true"
            >
              <Image
                src="/images/alpi.png"
                alt=""
                width={48}
                height={48}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-extrabold text-[var(--color-purple)] leading-tight">
                Pasito
              </span>
              <span className="hidden sm:block text-xs text-[var(--color-purple-light)] leading-tight">
                Aprende paso a paso
              </span>
            </div>
          </Link>

          {/* Navegación escritorio */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={` px-4 py-2.5 rounded-xl font-bold text-base min-h-[44px] inline-flex items-center transition-colors ${active
                      ? 'bg-[var(--color-purple)] text-white shadow-sm'
                      : 'text-[var(--color-purple)] hover:bg-[var(--color-lavender)] hover:text-[var(--color-purple)]'
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Botón menú móvil */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border-2 border-[var(--color-purple)] text-[var(--color-purple)] font-bold min-h-[44px] min-w-[44px] bg-white hover:bg-[var(--color-lavender)] cursor-pointer"
            aria-expanded={menuOpen}
            aria-controls="mobile-main-nav"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M4 6H20M4 12H20M4 18H20"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
            <span className="text-sm">{menuOpen ? 'Cerrar' : 'Menú'}</span>
          </button>
        </div>

        {/* Menú desplegable móvil */}
        {menuOpen && (
          <nav
            id="mobile-main-nav"
            aria-label="Navegación principal móvil"
            className="md:hidden mt-3 pt-3 border-t border-[var(--color-lavender-dark)] flex flex-col gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={` px-4 py-3 rounded-xl font-bold text-base min-h-[48px] flex items-center justify-between transition-colors ${active
                      ? 'bg-[var(--color-purple)] text-white'
                      : 'bg-[var(--color-lavender)]/60 text-[var(--color-purple)] hover:bg-[var(--color-lavender)]'
                    }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-yellow)]">
                      Actual
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
