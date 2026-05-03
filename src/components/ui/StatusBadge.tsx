import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'available' | 'booked' | 'maintenance';
}

const statusStyles = {
  available: 'bg-emerald-500/20 text-emerald-400',
  booked: 'bg-amber-500/20 text-amber-400',
  maintenance: 'bg-red-500/20 text-red-400',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', statusStyles[status])}>
      {status}
    </span>
  );
}
