import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, SlidersHorizontal } from 'lucide-react';
import { PropertyType } from '@/data/listings';

export interface Filters {
  radius: number;
  types: PropertyType[];
  maxPrice: number;
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: Filters;
  onApply: (filters: Filters) => void;
}

const radiusOptions = [1, 3, 5, 10];
const typeOptions: PropertyType[] = ['Hotel', 'Airbnb', 'Lodge', 'Room'];
const priceOptions = [20000, 50000, 100000, 200000, 500000];

const FilterModal = ({ isOpen, onClose, filters, onApply }: FilterModalProps) => {
  const [local, setLocal] = useState<Filters>(filters);

  const toggleType = (type: PropertyType) => {
    setLocal(prev => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter(t => t !== type)
        : [...prev.types, type],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 glass-strong rounded-t-3xl p-6 safe-bottom max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Filters</h2>
              </div>
              <button onClick={onClose} className="tap-scale w-8 h-8 rounded-full glass flex items-center justify-center">
                <X className="w-4 h-4 text-foreground" />
              </button>
            </div>

            {/* Radius */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Distance</h3>
              <div className="flex gap-2">
                {radiusOptions.map(r => (
                  <button
                    key={r}
                    onClick={() => setLocal(prev => ({ ...prev, radius: r }))}
                    className={`tap-scale flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      local.radius === r
                        ? 'bg-primary text-primary-foreground'
                        : 'glass text-foreground'
                    }`}
                  >
                    {r}km
                  </button>
                ))}
              </div>
            </div>

            {/* Property Type */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Property Type</h3>
              <div className="grid grid-cols-2 gap-2">
                {typeOptions.map(type => (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={`tap-scale py-2.5 rounded-xl text-sm font-medium transition-all ${
                      local.types.includes(type)
                        ? 'bg-primary text-primary-foreground'
                        : 'glass text-foreground'
                    }`}
                  >
                    {type === 'Room' ? 'Room for Rent' : type}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Max Price / Night</h3>
              <div className="flex flex-wrap gap-2">
                {priceOptions.map(p => (
                  <button
                    key={p}
                    onClick={() => setLocal(prev => ({ ...prev, maxPrice: p }))}
                    className={`tap-scale px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      local.maxPrice === p
                        ? 'bg-primary text-primary-foreground'
                        : 'glass text-foreground'
                    }`}
                  >
                    {(p / 1000).toFixed(0)}K
                  </button>
                ))}
              </div>
            </div>

            {/* Apply */}
            <button
              onClick={() => { onApply(local); onClose(); }}
              className="tap-scale w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-base btn-glow"
            >
              Apply Filters
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FilterModal;
