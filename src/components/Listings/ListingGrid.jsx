import ListingCard from './ListingCard'
import useListingStore from '../../store/listingStore'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'

export default function ListingGrid() {
  const { filteredListings, isLoading } = useListingStore()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
            <div className="aspect-[4/3] bg-brand-light/50" />
            <div className="p-4 space-y-3">
              <div className="h-5 bg-brand-light/50 rounded w-3/4" />
              <div className="h-4 bg-brand-light/50 rounded w-1/2" />
              <div className="h-4 bg-brand-light/50 rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (filteredListings.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
        <div className="w-16 h-16 rounded-2xl bg-brand-light/50 flex items-center justify-center mx-auto mb-4"><Home size={28} className="text-brand-accent" /></div>
        <h3 className="text-xl font-bold text-brand-dark mb-2">No listings found</h3>
        <p className="text-brand-accent">Try adjusting your filters or search criteria.</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredListings.map((listing, index) => <ListingCard key={listing.id} listing={listing} index={index} />)}
    </div>
  )
}
