import type { ReactNode } from 'react';
import AnimatedSection from './AnimatedSection';

interface SectionBlockProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

export default function SectionBlock({ title, children, delay = 0 }: SectionBlockProps) {
  return (
    <AnimatedSection delay={delay}>
      <div
        className="
          group
          my-6 p-6
          bg-white dark:bg-slate-800
          border-l-4 border-primary-500
          rounded-xl
          shadow-sm
          hover:shadow-md hover:-translate-y-1
          transition-all duration-300
          cursor-default
        "
      >
        <h2 className="text-xl font-semibold text-primary-500 dark:text-primary-400 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-300 transition-colors">
          {title}
        </h2>
        <div className="text-slate-600 dark:text-slate-300 leading-relaxed">{children}</div>
      </div>
    </AnimatedSection>
  );
}
