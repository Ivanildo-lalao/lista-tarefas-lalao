import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'custom' | 'default';
  bgClass?: string;
  textClass?: string;
  borderClass?: string;
  dotColor?: string;
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  bgClass = 'bg-slate-100',
  textClass = 'text-slate-700',
  borderClass = 'border-slate-200',
  dotColor,
  size = 'sm',
  icon,
}) => {
  const sizeClasses =
    size === 'sm' ? 'px-2 py-0.5 text-xs font-semibold' : 'px-2.5 py-1 text-xs font-bold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border tracking-wider uppercase font-medium ${sizeClasses} ${bgClass} ${textClass} ${borderClass} transition-colors`}
    >
      {dotColor && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />}
      {icon && <span className="inline-flex items-center">{icon}</span>}
      <span>{label}</span>
    </span>
  );
};
