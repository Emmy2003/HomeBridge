import { useEffect, useState } from 'react'
import useListingStore from '../store/listingStore'

export function useListings() {
  const { listings, filteredListings, isLoading, error, fetchListings, filters, setFilters, resetFilters } = useListingStore()
  const [hasFetched, setHasFetched] = useState(false)

  useEffect(() => {
    if (!hasFetched) { fetchListings(); setHasFetched(true) }
  }, [hasFetched, fetchListings])

  return { listings, filteredListings, isLoading, error, filters, setFilters, resetFilters, refetch: fetchListings }
}

export default useListings
