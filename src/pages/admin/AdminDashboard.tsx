import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';

export default function AdminDashboard() {
  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <motion.div {...fadeUp}>
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <GlassCard className="p-6 mb-4">
          <h2 className="text-lg font-semibold mb-2">Bookings</h2>
          <p className="text-chrome-400 text-sm">No bookings yet.</p>
        </GlassCard>
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold mb-2">Rooms</h2>
          <p className="text-chrome-400 text-sm">Manage your rooms from here.</p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
