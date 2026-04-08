import { useState, useCallback, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MOCK_LISTINGS, Listing } from '@/data/listings';
import SplashScreen from '@/components/SplashScreen';
import HeaderBar from '@/components/HeaderBar';
import SwipeDeck from '@/components/SwipeDeck';
import DetailPage from '@/components/DetailPage';
import FilterModal, { Filters } from '@/components/FilterModal';
import VendorDashboard from '@/components/VendorDashboard';
import AdminPanel from '@/components/AdminPanel';

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showVendor, setShowVendor] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    radius: 5,
    types: ['Hotel', 'Airbnb', 'Lodge', 'Room'],
    maxPrice: 500000,
  });

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.filter(l =>
      l.approved &&
      filters.types.includes(l.type) &&
      l.price <= filters.maxPrice
    );
  }, [filters]);

  const handleLike = useCallback((listing: Listing) => {
    console.log('Liked:', listing.title);
  }, []);

  const handleSkip = useCallback((listing: Listing) => {
    console.log('Skipped:', listing.title);
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="h-[100dvh] flex flex-col bg-background overflow-hidden">
      <HeaderBar
        onFilterClick={() => setShowFilters(true)}
        onVendorClick={() => setShowVendor(true)}
        onAdminClick={() => setShowAdmin(true)}
      />

      <div className="flex-1 min-h-0">
        <SwipeDeck
          listings={filteredListings}
          onLike={handleLike}
          onSkip={handleSkip}
          onTap={setSelectedListing}
        />
      </div>

      <FilterModal
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onApply={setFilters}
      />

      <AnimatePresence>
        {selectedListing && (
          <DetailPage
            listing={selectedListing}
            onBack={() => setSelectedListing(null)}
          />
        )}
        {showVendor && <VendorDashboard onBack={() => setShowVendor(false)} />}
        {showAdmin && <AdminPanel onBack={() => setShowAdmin(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default Index;
