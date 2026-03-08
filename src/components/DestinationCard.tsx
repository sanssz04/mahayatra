import { Star, MapPin, Clock, Heart } from 'lucide-react';
import { Destination } from '../types';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

interface Props {
  destination: Destination;
  onClick: (dest: Destination) => void;
  size?: 'large' | 'normal';
}

export default function DestinationCard({ destination, onClick, size = 'normal' }: Props) {
  const { currentUser, savedDestinations, saveDestination, unsaveDestination } = useAuth();
  const navigate = useNavigate();
  const isSaved = savedDestinations.includes(destination.id);

  const handleHeartClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    if (isSaved) {
      await unsaveDestination(destination.id);
    } else {
      await saveDestination(destination.id);
    }
  };

  const categoryColors: Record<string, string> = {
    'Heritage': 'bg-amber-100 text-amber-800',
    'Hill Station': 'bg-green-100 text-green-800',
    'Beach': 'bg-blue-100 text-blue-800',
    'Spiritual': 'bg-purple-100 text-purple-800',
    'Iconic': 'bg-orange-100 text-orange-800',
    'Wildlife': 'bg-teal-100 text-teal-800',
    'Fort': 'bg-red-100 text-red-800',
  };

  const budget3Days = destination.budgetPlans.find(p => p.days === 3);

  return (
    <div
      className={`card cursor-pointer group dest-card ${size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}`}
      onClick={() => onClick(destination)}
    >
      <div className={`relative overflow-hidden ${size === 'large' ? 'h-80' : 'h-52'}`}>
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 dest-overlay" />
        
        {/* Category tag */}
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm ${categoryColors[destination.type] || 'bg-gray-100 text-gray-800'}`}>
            {destination.type}
          </span>
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-12 flex items-center gap-1 bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1.5 rounded-full">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          {destination.rating}
        </div>

        {/* Heart */}
        <button
          onClick={handleHeartClick}
          className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full flex items-center justify-center transition-all"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-white'}`}
          />
        </button>

        {/* Budget badge */}
        {budget3Days?.underBudget && (
          <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            3 Days Under ₹4500
          </div>
        )}

        {/* Destination name overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform">
          <h3 className="text-white font-display font-bold text-xl leading-tight">{destination.name}</h3>
          <div className="flex items-center gap-1 text-white/80 text-sm mt-1">
            <MapPin className="w-3.5 h-3.5" />
            {destination.location}
          </div>
        </div>
      </div>

      <div className="p-4">
        <p className="text-gray-600 text-sm line-clamp-2">{destination.description}</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5" />
            Best: {destination.bestTimeToVisit.split(' ')[0]} - {destination.bestTimeToVisit.split(' ').slice(-1)[0]}
          </div>
          <span className="text-orange-500 text-sm font-semibold hover:text-orange-600">
            Explore →
          </span>
        </div>
      </div>
    </div>
  );
}
