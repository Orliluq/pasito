/**
 * Breadcrumbs - Navegación jerárquica
 * 
 * Muestra el camino de navegación actual y permite regresar
 * a niveles superiores.
 */

'use client';

import Link from 'next/link';
import { ArrowIcon } from '@/components/icons';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Navegación de ruta"
      className={`text-sm ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 && (
                <ArrowIcon
                  direction="right"
                  size={12}
                  className="text-[var(--color-purple-light)]"
                  aria-hidden="true"
                />
              )}

              {isLast ? (
                <span
                  className="text-[var(--color-purple)] font-semibold"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-[var(--color-purple-light)] hover:text-[var(--color-turquoise)] transition-colors no-underline font-medium"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
