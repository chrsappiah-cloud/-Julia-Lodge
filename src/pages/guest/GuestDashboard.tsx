import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';

export default function GuestDashboard() {
  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <motion.div {...fadeUp}>
        <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
        <GlassCard className="p-6">
          <p className="text-chrome-400 text-sm">You have no bookings yet. Explore our rooms to get started!</p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
