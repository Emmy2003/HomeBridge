import { motion } from 'framer-motion'
import { MapPin, Bed, Bath, Maximize, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ListingCard({ listing, index = 0 }) {
  const formatPrice = (price) => {
    if (price >= 1000000) return `₦${(price / 1000000).toFixed(1)}M`
    if (price >= 1000) return `₦${(price / 1000).toFixed(0)}K`
    return `₦${price}`
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05, duration: 0.4 }}>
      <Link to={`/listing/${listing.id}`} className="group block">
        <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-brand-brown/5 transition-all duration-300">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img src={listing.images[0] || '/placeholder.jpg'} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute top-3 left-3 px-3 py-1.5 bg-brand-brown text-brand-cream text-sm font-bold rounded-lg">{formatPrice(listing.price)}/yr</div>
            {listing.isRented && <div className="absolute top-3 right-3 px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-lg">RENTED</div>}
            <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white/90 text-xs"><Eye size={12} /><span>{listing.views} views</span></div>
          </div>
          <div className="p-4">
            <h3 className="font-bold text-brand-dark text-lg mb-1 line-clamp-1 group-hover:text-brand-brown transition-colors">{listing.title}</h3>
            <div className="flex items-center gap-1 text-brand-accent text-sm mb-3"><MapPin size={14} /><span className="line-clamp-1">{listing.location}</span></div>
            <div className="flex items-center gap-4 text-sm text-brand-accent">
              <span className="flex items-center gap-1"><Bed size={14} /> {listing.bedrooms} bed</span>
              <span className="flex items-center gap-1"><Bath size={14} /> {listing.bathrooms} bath</span>
              <span className="flex items-center gap-1"><Maximize size={14} /> {listing.area}m²</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {listing.amenities.slice(0, 3).map((amenity) => (
                <span key={amenity} className="px-2 py-0.5 bg-brand-cream text-brand-brown text-xs font-medium rounded-md">{amenity}</span>
              ))}
              {listing.amenities.length > 3 && <span className="px-2 py-0.5 bg-brand-cream text-brand-brown text-xs font-medium rounded-md">+{listing.amenities.length - 3}</span>}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
