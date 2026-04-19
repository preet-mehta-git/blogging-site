import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`
        bg-white/80 dark:bg-slate-800/80
        backdrop-blur-sm
        border border-slate-200/60 dark:border-slate-700/60
        rounded-2xl
        shadow-sm shadow-slate-200/50 dark:shadow-slate-900/50
        ${hover ? 'hover:shadow-lg hover:shadow-slate-200/80 dark:hover:shadow-slate-900/80 hover:-translate-y-1 transition-all duration-300' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
