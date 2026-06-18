import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, Search, ChevronDown } from 'lucide-react'
import useListingStore from '../../store/listingStore'

export default function ListingFilter() {
  const [isOpen, setIsOpen] = useState(false)
  const { filters, setFilters, resetFilters } = useListingStore()

  const propertyTypes = [
    { value: 'all', label: 'All Types' }, { value: 'apartment', label: 'Apartment' },
    { value: 'flat', label: 'Flat' }, { value: 'duplex', label: 'Duplex' },
    { value: 'bungalow', label: 'Bungalow' }, { value: 'terrace', label: 'Terrace' },
    { value: 'self-contained', label: 'Self-Contained' },
  ]

  const bedroomOptions = [{ value: 'any', label: 'Any' }, { value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }, { value: '4', label: '4+' }]
  const amenitiesList = ['AC', 'Parking', 'Security', 'Pool', 'Generator', 'Water', 'Garden', 'CCTV', 'Smart Home', 'Playground']

  const toggleAmenity = (amenity) => {
    const current = filters.amenities
    const updated = current.includes(amenity) ? current.filter(a => a !== amenity) : [...current, amenity]
    setFilters({ amenities: updated })
  }

  const hasActiveFilters = filters.location || filters.propertyType !== 'all' || filters.bedrooms !== 'any' || filters.amenities.length > 0

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={18} />
          <input type="text" value={filters.location} onChange={(e) => setFilters({ location: e.target.value })}
            placeholder="Search by location in Bonny Island..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-brand-light bg-white/80 text-brand-dark placeholder:text-brand-accent/50 focus:outline-none focus:ring-2 focus:ring-brand-brown/30 focus:border-brand-brown transition-all" />
        </div>
        <button onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all ${isOpen || hasActiveFilters ? 'bg-brand-brown text-brand-cream' : 'bg-white/80 text-brand-brown border border-brand-light hover:bg-brand-cream'}`}>
          <SlidersHorizontal size={18} /><span className="hidden sm:inline">Filters</span>
          {hasActiveFilters && <span className="w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">!</span>}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="glass-card rounded-2xl p-5 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-brand-dark">Filters</h3>
                <div className="flex items-center gap-2">
                  {hasActiveFilters && <button onClick={resetFilters} className="text-sm text-red-500 hover:text-red-600 font-medium">Reset All</button>}
                  <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-brand-light rounded-lg transition-colors"><X size={18} className="text-brand-accent" /></button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Property Type</label>
                  <div className="relative">
                    <select value={filters.propertyType} onChange={(e) => setFilters({ propertyType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-brand-light bg-white/80 text-brand-dark appearance-none focus:outline-none focus:ring-2 focus:ring-brand-brown/30">
                      {propertyTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-accent pointer-events-none" size={16} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Bedrooms</label>
                  <div className="relative">
                    <select value={filters.bedrooms} onChange={(e) => setFilters({ bedrooms: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-brand-light bg-white/80 text-brand-dark appearance-none focus:outline-none focus:ring-2 focus:ring-brand-brown/30">
                      {bedroomOptions.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-accent pointer-events-none" size={16} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Max Price: ₦{(filters.maxPrice / 1000000).toFixed(1)}M</label>
                  <input type="range" min="100000" max="5000000" step="100000" value={filters.maxPrice} onChange={(e) => setFilters({ maxPrice: parseInt(e.target.value) })} className="w-full accent-brand-brown" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-2">Min Price: ₦{(filters.minPrice / 1000).toFixed(0)}K</label>
                  <input type="range" min="0" max="2000000" step="50000" value={filters.minPrice} onChange={(e) => setFilters({ minPrice: parseInt(e.target.value) })} className="w-full accent-brand-brown" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-dark mb-2">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {amenitiesList.map((amenity) => (
                    <button key={amenity} onClick={() => toggleAmenity(amenity)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filters.amenities.includes(amenity) ? 'bg-brand-brown text-brand-cream' : 'bg-white/60 text-brand-accent border border-brand-light hover:border-brand-brown'}`}>
                      {amenity}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
