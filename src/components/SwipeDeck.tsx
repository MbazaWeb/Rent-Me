import { useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Listing } from '@/data/listings';
import SwipeCard from './SwipeCard';
import { Heart, X } from 'lucide-react';

interface SwipeDeckProps {
  listings: Listing[];
  onLike: (listing: Listing) => void;
  onSkip: (listing: Listing) => void;
  onTap: (listing: Listing) => void;
}

const SwipeDeck = ({ listings, onLike, onSkip, onTap }: SwipeDeckProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitX, setExitX] = useState(0);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const skipOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = useCallback((_: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      setExitX(300);
      onLike(listings[currentIndex]);
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setExitX(0);
      }, 200);
    } else if (info.offset.x < -threshold) {
      setExitX(-300);
      onSkip(listings[currentIndex]);
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setExitX(0);
      }, 200);
    }
  }, [currentIndex, listings, onLike, onSkip]);

  const handleButton = useCallback((direction: 'like' | 'skip') => {
    setExitX(direction === 'like' ? 300 : -300);
    if (direction === 'like') onLike(listings[currentIndex]);
    else onSkip(listings[currentIndex]);
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setExitX(0);
    }, 200);
  }, [currentIndex, listings, onLike, onSkip]);

  if (currentIndex >= listings.length) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <div className="text-5xl mb-4">🏠</div>
        <h3 className="text-xl font-bold text-foreground mb-2">No more listings</h3>
        <p className="text-muted-foreground text-sm">Try adjusting your filters to see more places</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Cards Stack */}
      <div className="relative flex-1 mx-4">
        {/* Background card */}
        {currentIndex + 1 < listings.length && (
          <div className="absolute inset-0 scale-[0.95] opacity-50">
            <SwipeCard listing={listings[currentIndex + 1]} onTap={() => {}} />
          </div>
        )}

        {/* Active card */}
        <motion.div
          key={currentIndex}
          className="absolute inset-0"
          style={{ x, rotate }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.7}
          onDragEnd={handleDragEnd}
          animate={{ x: exitX }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <SwipeCard
            listing={listings[currentIndex]}
            onTap={() => onTap(listings[currentIndex])}
          />

          {/* Like indicator */}
          <motion.div
            className="absolute top-8 left-8 px-4 py-2 rounded-xl border-2 border-primary bg-primary/20 -rotate-12"
            style={{ opacity: likeOpacity }}
          >
            <span className="text-primary font-bold text-lg">LIKE</span>
          </motion.div>

          {/* Skip indicator */}
          <motion.div
            className="absolute top-8 right-8 px-4 py-2 rounded-xl border-2 border-destructive bg-destructive/20 rotate-12"
            style={{ opacity: skipOpacity }}
          >
            <span className="text-destructive font-bold text-lg">NOPE</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-6 py-6">
        <button
          onClick={() => handleButton('skip')}
          className="tap-scale w-14 h-14 rounded-full glass flex items-center justify-center"
        >
          <X className="w-6 h-6 text-destructive" />
        </button>
        <button
          onClick={() => handleButton('like')}
          className="tap-scale w-16 h-16 rounded-full bg-primary flex items-center justify-center btn-glow"
        >
          <Heart className="w-7 h-7 text-primary-foreground" />
        </button>
      </div>
    </div>
  );
};

export default SwipeDeck;
