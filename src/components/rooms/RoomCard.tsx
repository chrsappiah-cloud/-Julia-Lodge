import { GlassCard } from '@/components/ui/GlassCard';

interface RoomCardProps {
  name: string;
  price: number;
  description: string;
  onClick?: () => void;
}

export function RoomCard({ name, price, description, onClick }: RoomCardProps) {
  return (
    <GlassCard className="p-6" hover3D onClick={onClick}>
      <h3 className="text-lg font-semibold mb-1">{name}</h3>
      <p className="text-chrome-400 text-sm mb-2">{description}</p>
      <span className="text-emerald-400 font-bold">${price}/night</span>
    </GlassCard>
  );
}
