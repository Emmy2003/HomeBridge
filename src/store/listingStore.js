import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEMO_LISTINGS = [
  {
    id: 'lst_001', title: 'Modern 3-Bedroom Apartment',
    description: 'Spacious apartment with modern fittings, 24/7 power, and security. Located in a serene estate.',
    price: 850000, location: 'Finima, Bonny Island',
    coordinates: { lat: 4.45, lng: 7.18 },
    propertyType: 'apartment', bedrooms: 3, bathrooms: 2, area: 120,
    amenities: ['AC','Parking','Security','Water','Generator'],
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
    landlordId: 'usr_landlord1', landlordName: 'Emmanuel Johnson', landlordPhone: '+234 801 234 5678',
    status: 'available', isRented: false, createdAt: '2026-05-15T10:00:00Z', views: 124,
  },
  {
    id: 'lst_002', title: 'Cozy 2-Bedroom Flat',
    description: 'Well-maintained flat in a quiet neighborhood. Close to market and transport.',
    price: 450000, location: 'Orosiriri, Bonny Island',
    coordinates: { lat: 4.46, lng: 7.17 },
    propertyType: 'flat', bedrooms: 2, bathrooms: 1, area: 85,
    amenities: ['Water','Parking'],
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
    landlordId: 'usr_landlord2', landlordName: 'Sarah Williams', landlordPhone: '+234 802 345 6789',
    status: 'available', isRented: false, createdAt: '2026-05-20T14:30:00Z', views: 89,
  },
  {
    id: 'lst_003', title: 'Luxury 4-Bedroom Duplex',
    description: 'Executive duplex with swimming pool, smart home features, and premium finishes.',
    price: 2500000, location: 'Peter Odili Road, Bonny Island',
    coordinates: { lat: 4.44, lng: 7.19 },
    propertyType: 'duplex', bedrooms: 4, bathrooms: 4, area: 300,
    amenities: ['AC','Parking','Security','Pool','Generator','Smart Home','CCTV'],
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
    landlordId: 'usr_landlord1', landlordName: 'Emmanuel Johnson', landlordPhone: '+234 801 234 5678',
    status: 'available', isRented: false, createdAt: '2026-06-01T09:00:00Z', views: 256,
  },
  {
    id: 'lst_004', title: 'Self-Contained Studio',
    description: 'Affordable self-contained room for students or young professionals.',
    price: 180000, location: 'Aggrey Road, Bonny Island',
    coordinates: { lat: 4.47, lng: 7.16 },
    propertyType: 'self-contained', bedrooms: 1, bathrooms: 1, area: 25,
    amenities: ['Water','Fan'],
    images: ['https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800'],
    landlordId: 'usr_landlord3', landlordName: 'Grace Okon', landlordPhone: '+234 803 456 7890',
    status: 'available', isRented: false, createdAt: '2026-06-10T11:00:00Z', views: 67,
  },
  {
    id: 'lst_005', title: '3-Bedroom Bungalow',
    description: 'Standalone bungalow with compound, perfect for families.',
    price: 1200000, location: 'New Road, Bonny Island',
    coordinates: { lat: 4.43, lng: 7.20 },
    propertyType: 'bungalow', bedrooms: 3, bathrooms: 2, area: 200,
    amenities: ['AC','Parking','Security','Garden','Generator'],
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'],
    landlordId: 'usr_landlord2', landlordName: 'Sarah Williams', landlordPhone: '+234 802 345 6789',
    status: 'available', isRented: false, createdAt: '2026-06-12T08:00:00Z', views: 143,
  },
  {
    id: 'lst_006', title: '2-Bedroom Terrace House',
    description: 'Modern terrace in gated community with shared facilities.',
    price: 650000, location: 'Finima Estate, Bonny Island',
    coordinates: { lat: 4.455, lng: 7.185 },
    propertyType: 'terrace', bedrooms: 2, bathrooms: 2, area: 100,
    amenities: ['AC','Parking','Security','Water','Playground'],
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
    landlordId: 'usr_landlord1', landlordName: 'Emmanuel Johnson', landlordPhone: '+234 801 234 5678',
    status: 'available', isRented: false, createdAt: '2026-06-14T16:00:00Z', views: 98,
  },
]

const useListingStore = create(
  persist(
    (set, get) => ({
      listings: [],
      myListings: [],
      filteredListings: [],
      selectedListing: null,
      isLoading: false,
      error: null,
      filters: { location: '', minPrice: 0, maxPrice: 5000000, propertyType: 'all', bedrooms: 'any', amenities: [] },

      fetchListings: async () => {
        set({ isLoading: true, error: null })
        try {
          await new Promise(r => setTimeout(r, 800))
          set({ listings: DEMO_LISTINGS, filteredListings: DEMO_LISTINGS, isLoading: false })
          return { success: true }
        } catch (err) {
          set({ error: err.message, isLoading: false })
          return { success: false, error: err.message }
        }
      },

      createListing: async (listingData) => {
        set({ isLoading: true })
        try {
          await new Promise(r => setTimeout(r, 1000))
          const newListing = {
            id: 'lst_' + Math.random().toString(36).substr(2, 9),
            ...listingData, status: 'available', isRented: false,
            createdAt: new Date().toISOString(), views: 0,
          }
          set((state) => ({
            listings: [newListing, ...state.listings],
            myListings: [newListing, ...state.myListings],
            isLoading: false,
          }))
          return { success: true, listing: newListing }
        } catch (err) {
          set({ error: err.message, isLoading: false })
          return { success: false }
        }
      },

      markAsRented: (listingId) => {
        set((state) => ({
          listings: state.listings.map(l => l.id === listingId ? { ...l, isRented: true, status: 'rented' } : l),
          myListings: state.myListings.map(l => l.id === listingId ? { ...l, isRented: true, status: 'rented' } : l),
          filteredListings: state.filteredListings.map(l => l.id === listingId ? { ...l, isRented: true, status: 'rented' } : l),
        }))
      },

      deleteListing: (listingId) => {
        set((state) => ({
          listings: state.listings.filter(l => l.id !== listingId),
          myListings: state.myListings.filter(l => l.id !== listingId),
          filteredListings: state.filteredListings.filter(l => l.id !== listingId),
        }))
      },

      selectListing: (listing) => set({ selectedListing: listing }),
      clearSelectedListing: () => set({ selectedListing: null }),

      setFilters: (newFilters) => {
        set((state) => {
          const filters = { ...state.filters, ...newFilters }
          const filtered = state.listings.filter(listing => {
            if (filters.location && !listing.location.toLowerCase().includes(filters.location.toLowerCase())) return false
            if (listing.price < filters.minPrice || listing.price > filters.maxPrice) return false
            if (filters.propertyType !== 'all' && listing.propertyType !== filters.propertyType) return false
            if (filters.bedrooms !== 'any' && listing.bedrooms !== parseInt(filters.bedrooms)) return false
            if (filters.amenities.length > 0 && !filters.amenities.every(a => listing.amenities.includes(a))) return false
            return true
          })
          return { filters, filteredListings: filtered }
        })
      },

      resetFilters: () => {
        set((state) => ({
          filters: { location: '', minPrice: 0, maxPrice: 5000000, propertyType: 'all', bedrooms: 'any', amenities: [] },
          filteredListings: state.listings,
        }))
      },

      clearError: () => set({ error: null }),
    }),
    { name: 'homebridge-listings', partialize: (state) => ({ myListings: state.myListings }) }
  )
)

export default useListingStore
