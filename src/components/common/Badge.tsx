import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'cyan' | 'coral' | 'teal' | 'neutral';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'cyan',
  size = 'sm',
  icon
}) => {
  const variantStyles = {
    cyan: 'bg-[#64D8E5]/10 text-[#64D8E5] border-[#64D8E5]/30',
    coral: 'bg-[#F35B83]/10 text-[#F35B83] border-[#F35B83]/30',
    teal: 'bg-[#0B5363]/30 text-cyan-200 border-[#0B5363]/60',
    neutral: 'bg-white/5 text-[#A7BDC6] border-white/10'
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 tracking-wider',
    md: 'text-xs px-3 py-1 tracking-wider'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono font-medium border uppercase backdrop-blur-sm ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {icon && <span className="opacity-80">{icon}</span>}
      {label}
    </span>
  );
};
