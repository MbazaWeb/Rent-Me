import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Listing, formatTZS } from '@/data/listings';
import { ArrowLeft, MapPin, Phone, ChevronLeft, ChevronRight } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface DetailPageProps {
  listing: Listing;
  onBack: () => void;
}

const DetailPage = ({ listing, onBack }: DetailPageProps) => {
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = () => setImageIndex(prev => (prev + 1) % listing.images.length);
  const prevImage = () => setImageIndex(prev => (prev - 1 + listing.images.length) % listing.images.length);

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-40 bg-background overflow-y-auto"
    >
      {/* Image Gallery */}
      <div className="relative h-[50vh] w-full">
        <AnimatePresence mode="wait">
          <motion.img
            key={imageIndex}
            src={listing.images[imageIndex]}
            alt={listing.title}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />

        {/* Nav */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center tap-scale"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>

        {/* Image controls */}
        {listing.images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full glass flex items-center justify-center tap-scale">
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full glass flex items-center justify-center tap-scale">
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {listing.images.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${i === imageIndex ? 'bg-primary w-6' : 'bg-foreground/30'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="px-5 -mt-6 relative z-10 pb-28">
        <div className="glass-card p-5 mb-4">
          <div className="flex items-start justify-between mb-2">
            <span className="badge-glass px-3 py-1 rounded-full text-xs font-semibold text-primary">
              {listing.type === 'Room' ? 'Room for Rent' : listing.type}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">{listing.title}</h1>
          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4" />
            <span>{listing.location}</span>
          </div>
          <div className="price-tag text-3xl">
            {formatTZS(listing.price)}
            <span className="text-base font-normal text-muted-foreground">/night</span>
          </div>
        </div>

        <div className="glass-card p-5 mb-4">
          <h3 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wider">About</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{listing.description}</p>
        </div>

        {/* Map placeholder */}
        <div className="glass-card p-5 mb-4">
          <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Location</h3>
          <div className="w-full h-40 rounded-2xl bg-secondary flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">{listing.location}</p>
              <p className="text-[10px] text-muted-foreground mt-1">
                {listing.lat.toFixed(4)}, {listing.lng.toFixed(4)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 safe-bottom" style={{ background: 'linear-gradient(to top, hsl(var(--background)), transparent)' }}>
        <div className="glass-strong p-3 flex gap-3">
          <a
            href={`tel:${listing.phone}`}
            className="tap-scale flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-secondary text-foreground font-semibold text-sm"
          >
            <Phone className="w-4 h-4" />
            Call
          </a>
          <a
            href={`https://wa.me/${listing.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-scale flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm btn-glow"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default DetailPage;
