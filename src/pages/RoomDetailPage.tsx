import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { DiamondButton } from '@/components/ui/DiamondButton';
import { fadeUp } from '@/lib/motion';

const rooms: Record<string, { name: string; price: number; description: string }> = {
  '1': { name: 'Emerald Suite', price: 250, description: 'Luxurious suite with garden view, king-sized bed, and private lounge area.' },
  '2': { name: 'Diamond Room', price: 180, description: 'Elegant room with panoramic city views and modern amenities.' },
  '3': { name: 'Ruby Chamber', price: 320, description: 'Premium suite with private balcony, jacuzzi, and complimentary minibar.' },
};

export default function RoomDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = rooms[id ?? ''];

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-chrome-400">Room not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <motion.div {...fadeUp}>
        <GlassCard className="p-8" emeraldBorder>
          <h1 className="text-3xl font-bold mb-2">{room.name}</h1>
          <p className="text-chrome-400 mb-4">{room.description}</p>
          <p className="text-emerald-400 font-bold text-2xl mb-6">${room.price}/night</p>
          <DiamondButton onClick={() => navigate('/booking')} fullWidth>
            Book Now
          </DiamondButton>
        </GlassCard>
      </motion.div>
    </div>
  );
}
