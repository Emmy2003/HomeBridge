import { useEffect } from 'react'
import { motion } from 'framer-motion'
import ListingFilter from '../components/Listings/ListingFilter'
import ListingGrid from '../components/Listings/ListingGrid'
import useListings from '../hooks/useListings'

export default function Browse() {
  const { isLoading, filteredListings } = useListings()
  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-brand-dark">Browse Listings</h1>
            <p className="text-brand-accent mt-1">{isLoading ? 'Loading properties...' : `${filteredListings.length} properties available in Bonny Island`}</p>
          </div>
          <ListingFilter />
          <ListingGrid />
        </motion.div>
      </div>
    </div>
  )
}
