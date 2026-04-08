import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, X, Users, Home, Shield } from 'lucide-react';
import { MOCK_LISTINGS, Listing, formatTZS } from '@/data/listings';

interface AdminPanelProps {
  onBack: () => void;
}

const AdminPanel = ({ onBack }: AdminPanelProps) => {
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [tab, setTab] = useState<'listings' | 'users'>('listings');

  const pendingCount = listings.filter(l => !l.approved).length;

  const toggleApproval = (id: string) => {
    setListings(prev => prev.map(l => l.id === id ? { ...l, approved: !l.approved } : l));
  };

  const removeListing = (id: string) => {
    setListings(prev => prev.filter(l => l.id !== id));
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-40 bg-background overflow-y-auto"
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="tap-scale w-10 h-10 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" /> Admin
            </h1>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: 'Total', value: listings.length, icon: Home },
            { label: 'Pending', value: pendingCount, icon: Shield },
            { label: 'Users', value: 3, icon: Users },
          ].map(stat => (
            <div key={stat.label} className="glass-card p-3 text-center">
              <stat.icon className="w-4 h-4 text-primary mx-auto mb-1" />
              <div className="text-lg font-bold text-foreground">{stat.value}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {(['listings', 'users'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`tap-scale flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                tab === t ? 'bg-primary text-primary-foreground' : 'glass text-foreground'
              }`}
            >
              {t === 'listings' ? 'Listings' : 'Users'}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === 'listings' ? (
          <div className="space-y-3">
            {listings.map(listing => (
              <div key={listing.id} className="glass-card p-3 flex gap-3">
                <img src={listing.images[0]} alt={listing.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground line-clamp-1">{listing.title}</h3>
                  <p className="text-xs text-muted-foreground">{listing.area}</p>
                  <p className="text-xs font-bold text-primary">{formatTZS(listing.price)}</p>
                  <span className={`text-[10px] font-medium ${listing.approved ? 'text-primary' : 'text-accent'}`}>
                    {listing.approved ? '● Approved' : '● Pending'}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => toggleApproval(listing.id)}
                    className={`tap-scale w-8 h-8 rounded-lg flex items-center justify-center ${listing.approved ? 'glass' : 'bg-primary'}`}
                  >
                    <Check className={`w-3.5 h-3.5 ${listing.approved ? 'text-foreground' : 'text-primary-foreground'}`} />
                  </button>
                  <button
                    onClick={() => removeListing(listing.id)}
                    className="tap-scale w-8 h-8 rounded-lg glass flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5 text-destructive" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {['Vendor Alpha', 'Vendor Beta', 'Vendor Gamma'].map((name, i) => (
              <div key={i} className="glass-card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground">{name}</h3>
                  <p className="text-xs text-muted-foreground">{2 + i} listings · Joined 2025</p>
                </div>
                <span className="text-[10px] text-primary font-medium">Active</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AdminPanel;
