import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { springBounce } from '@/lib/motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover3D?: boolean;
  emeraldBorder?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className, hover3D, emeraldBorder, onClick }: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover3D ? { scale: 1.02, rotateX: -2, rotateY: 2 } : { scale: 1.01 }}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      transition={springBounce}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={cn(
        'glass-card rounded-2xl overflow-hidden',
        emeraldBorder && 'diamond-border',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="metallic-shine absolute inset-0 pointer-events-none rounded-2xl" />
      <div className="relative z-[1]">{children}</div>
    </motion.div>
  );
}
