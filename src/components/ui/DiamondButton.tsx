import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { springSnappy } from '@/lib/motion';

interface DiamondButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
}

export function DiamondButton({
  children, onClick, variant = 'primary', size = 'md',
  disabled, className, type = 'button', fullWidth,
}: DiamondButtonProps) {
  const base = 'relative inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition-all overflow-hidden';

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variants = {
    primary: 'bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 text-white emerald-glow-strong',
    secondary: 'glass-strong text-chrome-100 hover:text-white',
    ghost: 'text-chrome-300 hover:text-white hover:bg-white/5',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={springSnappy}
      className={cn(
        base,
        sizes[size],
        variants[variant],
        fullWidth && 'w-full',
        disabled && 'opacity-40 pointer-events-none',
        className
      )}
    >
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
      )}
      <span className="relative z-[1] flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
