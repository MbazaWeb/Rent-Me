import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { MOCK_LISTINGS, Listing, formatTZS, PropertyType } from '@/data/listings';

interface VendorDashboardProps {
  onBack: () => void;
}

const VendorDashboard = ({ onBack }: VendorDashboardProps) => {
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS.filter(l => l.vendorId === 'v1'));
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Room' as PropertyType,
    price: '',
    location: '',
    description: '',
    phone: '',
  });

  const handleSubmit = () => {
    if (!formData.title || !formData.price || !formData.location) return;
    const newListing: Listing = {
      id: Date.now().toString(),
      title: formData.title,
      type: formData.type,
      price: parseInt(formData.price),
      location: formData.location,
      area: formData.location.split(',')[0],
      description: formData.description,
      images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80'],
      phone: formData.phone || '+255700000000',
      whatsapp: formData.phone?.replace('+', '') || '255700000000',
      lat: -6.8,
      lng: 39.27,
      approved: false,
      vendorId: 'v1',
    };
    setListings(prev => [newListing, ...prev]);
    setShowForm(false);
    setFormData({ title: '', type: 'Room', price: '', location: '', description: '', phone: '' });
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
        <div className="flex items-center gap-3 mb-6">
          <button onClick={onBack} className="tap-scale w-10 h-10 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">My Listings</h1>
            <p className="text-xs text-muted-foreground">{listings.length} properties</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="tap-scale w-10 h-10 rounded-full bg-primary flex items-center justify-center btn-glow"
          >
            <Plus className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="glass-card p-4 mb-4 space-y-3"
          >
            <input
              value={formData.title}
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Property title"
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
            />
            <select
              value={formData.type}
              onChange={e => setFormData(prev => ({ ...prev, type: e.target.value as PropertyType }))}
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="Room">Room for Rent</option>
              <option value="Hotel">Hotel</option>
              <option value="Lodge">Lodge / Guesthouse</option>
              <option value="Airbnb">Airbnb</option>
            </select>
            <input
              value={formData.price}
              onChange={e => setFormData(prev => ({ ...prev, price: e.target.value }))}
              placeholder="Price per night (TZS)"
              type="number"
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              value={formData.location}
              onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="Location (e.g. Mikocheni, Dar es Salaam)"
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
            />
            <textarea
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Description"
              rows={3}
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary resize-none"
            />
            <input
              value={formData.phone}
              onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="Phone / WhatsApp (+255...)"
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={handleSubmit}
              className="tap-scale w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm btn-glow"
            >
              Submit Listing
            </button>
          </motion.div>
        )}

        {/* Listings */}
        <div className="space-y-3">
          {listings.map(listing => (
            <div key={listing.id} className="glass-card p-3 flex gap-3">
              <img
                src={listing.images[0]}
                alt={listing.title}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground line-clamp-1">{listing.title}</h3>
                <p className="text-xs text-muted-foreground">{listing.location}</p>
                <p className="text-sm font-bold text-primary mt-1">{formatTZS(listing.price)}</p>
                <div className="flex items-center gap-1 mt-1">
                  {listing.approved ? (
                    <span className="flex items-center gap-1 text-[10px] text-primary"><Eye className="w-3 h-3" /> Live</span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-accent"><EyeOff className="w-3 h-3" /> Pending</span>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button className="tap-scale w-8 h-8 rounded-lg glass flex items-center justify-center">
                  <Edit className="w-3.5 h-3.5 text-foreground" />
                </button>
                <button
                  onClick={() => setListings(prev => prev.filter(l => l.id !== listing.id))}
                  className="tap-scale w-8 h-8 rounded-lg glass flex items-center justify-center"
                >
                  <Trash2 className="w-3.5 h-3.5 text-destructive" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default VendorDashboard;
