import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'light' | 'dark' | 'color';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showText = true,
  variant = 'color',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
    xl: 'text-5xl',
  }[size];
  const primaryColor = variant === 'light' ? '#22C7DD' : '#0B4DA2';
  const accentColor = variant === 'light' ? '#FFFFFF' : '#22C7DD';

  return (
    <div className={`flex flex-col select-none ${className}`}>
      {showText && (
        <>
          <span
            className={`font-display font-extrabold leading-none tracking-[0.08em] ${sizeClasses}`}
            style={{ color: accentColor }}
          >
            UVA
          </span>
          <span
            className="text-[9px] sm:text-[10px] font-bold tracking-wide whitespace-nowrap mt-1"
            style={{ color: primaryColor }}
          >
            Cleaning &amp; Pest Control
          </span>
        </>
      )}
    </div>
  );
};
