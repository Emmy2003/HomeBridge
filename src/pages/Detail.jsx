import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Bed, Bath, Maximize, MessageSquare, Phone, Share2, Heart, Check } from 'lucide-react'
import useListingStore from '../store/listingStore'
import useChatStore from '../store/chatStore'
import useAuthStore from '../store/authStore'
import { PaystackButton } from 'react-paystack'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { listings, selectListing, selectedListing } = useListingStore()
  const { startConversation } = useChatStore()
  const { user, isAuthenticated } = useAuthStore()

  const listing = selectedListing || listings.find(l => l.id === id)

  useEffect(() => {
    if (listing) selectListing(listing)
    return () => selectListing(null)
  }, [listing, selectListing])

  if (!listing) {
    return (
      <div className="min-h-screen bg-brand-cream pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-brand-accent">Property not found.</p>
          <button onClick={() => navigate('/browse')} className="btn-primary mt-4">Back to Browse</button>
        </div>
      </div>
    )
  }

  const handleContact = () => {
    if (!isAuthenticated) { navigate('/role-select'); return }
    startConversation({ id: listing.landlordId, name: listing.landlordName, avatar: null })
    navigate('/chat')
  }

  const formatPrice = (price) => {
    if (price >= 1000000) return `₦${(price / 1000000).toFixed(1)}M`
    if (price >= 1000) return `₦${(price / 1000).toFixed(0)}K`
    return `₦${price}`
  }

  const componentProps = {
    email: user?.email || 'demo@homebridge.ng',
    amount: listing.price * 100,
    metadata: { name: user?.name || 'Demo User', phone: user?.phone || '', custom_fields: [{ display_name: 'Property', variable_name: 'property', value: listing.title }, { display_name: 'Listing ID', variable_name: 'listing_id', value: listing.id }] },
    publicKey: 'pk_test_demo_key_homebridge_2026',
    text: `Pay ${formatPrice(listing.price)}`,
    onSuccess: () => alert('Payment successful! The landlord will be notified.'),
    onClose: () => console.log('Payment closed'),
  }

  return (
    <div className="min-h-screen bg-brand-cream pt-20 pb-12">
      <div className="relative h-[50vh] md:h-[60vh]">
        <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent" />
        <button onClick={() => navigate(-1)} className="absolute top-6 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/30 transition-colors"><ArrowLeft size={20} /></button>
        <div className="absolute bottom-6 left-4 right-4 md:left-8 md:right-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-brand-brown text-brand-cream text-xs font-bold rounded-lg">{listing.propertyType}</span>
              {listing.isRented && <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">Rented</span>}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{listing.title}</h1>
            <div className="flex items-center gap-2 text-white/80"><MapPin size={18} /><span>{listing.location}</span></div>
          </motion.div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-8 border-b border-brand-light/50">
            <div>
              <p className="text-sm text-brand-accent mb-1">Annual Rent</p>
              <p className="text-3xl font-bold text-brand-dark">{formatPrice(listing.price)}</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-3 rounded-xl bg-brand-cream border border-brand-light hover:bg-brand-light transition-colors"><Share2 size={18} className="text-brand-accent" /></button>
              <button className="p-3 rounded-xl bg-brand-cream border border-brand-light hover:bg-brand-light transition-colors"><Heart size={18} className="text-brand-accent" /></button>
              {!listing.isRented && <PaystackButton {...componentProps} className="px-6 py-3 bg-brand-brown text-brand-cream font-semibold rounded-xl hover:bg-brand-dark transition-all" />}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[{ icon: Bed, label: 'Bedrooms', value: listing.bedrooms }, { icon: Bath, label: 'Bathrooms', value: listing.bathrooms }, { icon: Maximize, label: 'Area', value: `${listing.area}m²` }].map((item) => (
              <div key={item.label} className="text-center p-4 bg-brand-cream/50 rounded-2xl">
                <item.icon size={24} className="text-brand-brown mx-auto mb-2" />
                <p className="text-xl font-bold text-brand-dark">{item.value}</p>
                <p className="text-xs text-brand-accent">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mb-8">
            <h3 className="text-lg font-bold text-brand-dark mb-3">Description</h3>
            <p className="text-brand-accent leading-relaxed">{listing.description}</p>
          </div>
          <div className="mb-8">
            <h3 className="text-lg font-bold text-brand-dark mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {listing.amenities.map((amenity) => <span key={amenity} className="flex items-center gap-1.5 px-4 py-2 bg-brand-cream rounded-xl text-sm font-medium text-brand-brown"><Check size={14} />{amenity}</span>)}
            </div>
          </div>
          <div className="mb-8 p-6 bg-brand-cream/50 rounded-2xl">
            <h3 className="text-lg font-bold text-brand-dark mb-4">Landlord</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-brown/10 flex items-center justify-center">
                  <span className="text-brand-brown font-bold text-lg">{listing.landlordName?.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-brand-dark">{listing.landlordName}</p>
                  <p className="text-sm text-brand-accent">{listing.landlordPhone}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a href={`tel:${listing.landlordPhone}`} className="p-3 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-colors"><Phone size={18} /></a>
                <button onClick={handleContact} className="px-4 py-3 bg-brand-brown text-brand-cream font-medium rounded-xl hover:bg-brand-dark transition-colors flex items-center gap-2"><MessageSquare size={18} />Message</button>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-dark mb-3">Location</h3>
            <div className="aspect-video bg-brand-light/30 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-brand-accent mx-auto mb-2" />
                <p className="text-brand-accent">{listing.location}</p>
                <p className="text-xs text-brand-light mt-1">Lat: {listing.coordinates.lat}, Lng: {listing.coordinates.lng}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
