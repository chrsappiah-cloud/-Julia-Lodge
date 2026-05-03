import { motion } from 'framer-motion';
import { ParticleField } from '@/components/ui/ParticleField';
import { GlassCard } from '@/components/ui/GlassCard';
import { DiamondButton } from '@/components/ui/DiamondButton';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleField />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div {...staggerContainer} initial="initial" animate="animate" className="text-center max-w-lg">
          <motion.h1 {...staggerItem} className="text-5xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-emerald-200 bg-clip-text text-transparent">
            Julia Lodge
          </motion.h1>
          <motion.p {...staggerItem} className="text-chrome-400 mb-8 text-lg">
            Luxury stays, unforgettable experiences
          </motion.p>
          <motion.div {...fadeUp}>
            <GlassCard className="p-8 mb-6" hover3D emeraldBorder>
              <h2 className="text-xl font-semibold mb-2">Welcome</h2>
              <p className="text-chrome-400 text-sm mb-4">
                Discover our exquisite rooms and book your perfect getaway.
              </p>
              <DiamondButton onClick={() => navigate('/rooms')} fullWidth>
                Explore Rooms
              </DiamondButton>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
