import { MapPin, SlidersHorizontal } from 'lucide-react';

interface HeaderBarProps {
  onFilterClick: () => void;
  onVendorClick: () => void;
  onAdminClick: () => void;
}

const HeaderBar = ({ onFilterClick, onVendorClick, onAdminClick }: HeaderBarProps) => {
  return (
    <div className="px-4 pt-4 pb-2">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight">
            <span className="text-gradient">Rent</span>
            <span className="text-foreground">Me</span>
          </h1>
        </div>
        <div className="flex gap-2">
          <button onClick={onVendorClick} className="tap-scale px-3 py-1.5 rounded-xl glass text-[10px] font-semibold text-foreground uppercase tracking-wider">
            Vendor
          </button>
          <button onClick={onAdminClick} className="tap-scale px-3 py-1.5 rounded-xl glass text-[10px] font-semibold text-foreground uppercase tracking-wider">
            Admin
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span>Dar es Salaam</span>
        </div>
        <button
          onClick={onFilterClick}
          className="tap-scale flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-xs font-medium text-foreground"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filter
        </button>
      </div>
    </div>
  );
};

export default HeaderBar;
