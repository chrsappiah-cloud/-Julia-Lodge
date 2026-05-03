import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { DiamondButton } from '@/components/ui/DiamondButton';
import { fadeUp } from '@/lib/motion';

export default function BookingPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <motion.div {...fadeUp}>
        <GlassCard className="p-8">
          <h1 className="text-2xl font-bold mb-4">Book Your Stay</h1>
          <p className="text-chrome-400 text-sm mb-6">Complete your reservation details below.</p>
          <form className="space-y-4">
            <input
              type="date"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
              placeholder="Check-in"
            />
            <input
              type="date"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
              placeholder="Check-out"
            />
            <DiamondButton type="submit" fullWidth>
              Confirm Booking
            </DiamondButton>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
}
