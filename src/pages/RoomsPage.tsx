import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { DiamondButton } from '@/components/ui/DiamondButton';
import { staggerContainer, staggerItem } from '@/lib/motion';
import { useNavigate } from 'react-router-dom';

const rooms = [
  { id: '1', name: 'Emerald Suite', price: 250, description: 'Luxurious suite with garden view' },
  { id: '2', name: 'Diamond Room', price: 180, description: 'Elegant room with city view' },
  { id: '3', name: 'Ruby Chamber', price: 320, description: 'Premium suite with private balcony' },
];

export default function RoomsPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Our Rooms</h1>
      <motion.div {...staggerContainer} initial="initial" animate="animate" className="space-y-4">
        {rooms.map((room) => (
          <motion.div key={room.id} {...staggerItem}>
            <GlassCard className="p-6" hover3D onClick={() => navigate(`/rooms/${room.id}`)}>
              <h2 className="text-xl font-semibold mb-1">{room.name}</h2>
              <p className="text-chrome-400 text-sm mb-3">{room.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 font-bold text-lg">${room.price}/night</span>
                <DiamondButton size="sm">View Details</DiamondButton>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
