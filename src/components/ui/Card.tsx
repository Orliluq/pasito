import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Card({ children, className = '', noPadding = false }: CardProps) {
  const baseStyles = 'bg-white rounded-2xl shadow-xl border-2 border-[var(--color-lavender-dark)] transition-all duration-200 hover:shadow-2xl hover:scale-[1.01]';
  const paddingStyles = noPadding ? '' : 'p-6 md:p-8';
  
  return (
    <div className={`${baseStyles} ${paddingStyles} ${className}`.trim()}>
      {children}
    </div>
  );
}
