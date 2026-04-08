import { Listing, formatTZS } from '@/data/listings';
import { MapPin } from 'lucide-react';

const typeBadgeColors: Record<string, string> = {
  Hotel: 'bg-primary/20 text-primary',
  Airbnb: 'bg-accent/20 text-accent',
  Lodge: 'bg-blue-500/20 text-blue-400',
  Room: 'bg-purple-500/20 text-purple-400',
};

const PropertyBadge = ({ type }: { type: string }) => (
  <span className={`badge-glass px-3 py-1 rounded-full text-xs font-semibold ${typeBadgeColors[type] || ''}`}>
    {type === 'Room' ? 'Room for Rent' : type}
  </span>
);

interface SwipeCardProps {
  listing: Listing;
  onTap: () => void;
}

const SwipeCard = ({ listing, onTap }: SwipeCardProps) => {
  return (
    <div
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      onClick={onTap}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
        {/* Background Image */}
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badge */}
        <div className="absolute top-4 left-4 z-10">
          <PropertyBadge type={listing.type} />
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
          <h2 className="text-xl font-bold text-foreground mb-1 line-clamp-1">
            {listing.title}
          </h2>
          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{listing.location}</span>
          </div>
          <div className="price-tag">
            {formatTZS(listing.price)}
            <span className="text-sm font-normal text-muted-foreground">/night</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwipeCard;
