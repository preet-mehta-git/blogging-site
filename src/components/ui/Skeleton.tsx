interface SkeletonProps {
  variant?: 'text' | 'image' | 'card';
  className?: string;
}

export default function Skeleton({ variant = 'text', className = '' }: SkeletonProps) {
  const base = 'animate-pulse bg-slate-200 dark:bg-slate-700 rounded-lg';

  switch (variant) {
    case 'image':
      return <div className={`${base} w-full h-48 rounded-xl ${className}`} />;
    case 'card':
      return (
        <div className={`${base} p-6 space-y-4 rounded-2xl ${className}`}>
          <div className="h-48 bg-slate-300 dark:bg-slate-600 rounded-xl" />
          <div className="h-6 bg-slate-300 dark:bg-slate-600 rounded w-3/4" />
          <div className="space-y-2">
            <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded" />
            <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-5/6" />
            <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-4/6" />
          </div>
        </div>
      );
    default:
      return <div className={`${base} h-4 w-full ${className}`} />;
  }
}
