import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled = false,
  type = 'button',
  ...props
}: ButtonProps) {
  // Base styles - large touch targets, rounded corners, smooth transitions, editorial depth
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  // Variant styles - Editorial palette
  const variantStyles = {
    primary: 'bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue-dark)] focus-visible:outline-[var(--color-blue)] active:scale-95 active:bg-[var(--color-blue-dark)] shadow-lg hover:shadow-xl hover:scale-[1.02]',
    secondary: 'bg-[var(--color-yellow)] text-[var(--color-purple)] hover:bg-[var(--color-yellow-dark)] focus-visible:outline-[var(--color-yellow)] active:scale-95 active:bg-[var(--color-yellow-dark)] shadow-lg hover:shadow-xl hover:scale-[1.02] font-extrabold',
    outline: 'bg-transparent border-2 border-[var(--color-turquoise)] text-[var(--color-turquoise)] hover:bg-[var(--color-blue-dark)] hover:text-white focus-visible:outline-[var(--color-blue-dark)] active:scale-95 shadow-sm hover:shadow-md',
  };

  // Size styles - ensuring minimum 44x44px touch target
  const sizeStyles = {
    sm: 'px-4 py-2 text-base min-h-[44px]',
    md: 'px-6 py-3 text-lg min-h-[52px]',
    lg: 'px-8 py-4 text-xl min-h-[60px]',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${className}`.trim();

  return (
    <button
      type={type}
      className={combinedClassName}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
