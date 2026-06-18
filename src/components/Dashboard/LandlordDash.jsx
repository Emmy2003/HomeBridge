import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Home, Eye, CheckCircle, TrendingUp, X, MapPin, Bed, Bath, DollarSign, Trash2 } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import useListingStore from '../../store/listingStore'
import { useNavigate } from 'react-router-dom'

export default function LandlordDash() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [activeTab, setActiveTab] = useState('listings')
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { listings, myListings, createListing, deleteListing, markAsRented, isLoading } = useListingStore()

  const myProperties = listings.filter(l => l.landlordId === user?.id || myListings.find(ml => ml.id === l.id))
  const totalViews = myProperties.reduce((sum, p) => sum + (p.views || 0), 0)
  const rentedCount = myProperties.filter(p => p.isRented).length
  const availableCount = myProperties.filter(p => !p.isRented).length

  const stats = [
    { label: 'Total Properties', value: myProperties.length, icon: Home, color: 'bg-blue-500' },
    { label: 'Total Views', value: totalViews, icon: Eye, color: 'bg-purple-500' },
    { label: 'Available', value: availableCount, icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Rented', value: rentedCount, icon: TrendingUp, color: 'bg-brand-brown' },
  ]

  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-brand-dark">Landlord Dashboard</h1>
            <p className="text-brand-accent mt-1">Manage your properties and track performance.</p>
          </div>
          <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2"><Plus size={18} /><span className="hidden sm:inline">Add Property</span></button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-5">
              <div className={`w-10 h-10 rounded-xl ${stat.color} text-white flex items-center justify-center mb-3`}><stat.icon size={20} /></div>
              <p className="text-2xl font-bold text-brand-dark">{stat.value}</p>
              <p className="text-sm text-brand-accent">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex gap-2 mb-6">
          {[{ id: 'listings', label: 'My Listings' }, { id: 'analytics', label: 'Analytics' }].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-brand-brown text-brand-cream' : 'bg-white/60 text-brand-accent hover:bg-white'}`}>{tab.label}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {activeTab === 'listings' && (
            <motion.div key="listings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {myProperties.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <Home size={28} className="text-brand-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-brand-dark mb-2">No properties yet</h3>
                  <p className="text-brand-accent mb-6">Add your first property listing to get started.</p>
                  <button onClick={() => setShowAddModal(true)} className="btn-primary">Add Property</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myProperties.map((property, index) => (
                    <motion.div key={property.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="glass-card rounded-2xl overflow-hidden">
                      <div className="relative aspect-[4/3]">
                        <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 px-3 py-1 bg-brand-brown text-brand-cream text-xs font-bold rounded-lg">₦{(property.price / 1000000).toFixed(1)}M/yr</div>
                        {property.isRented && <div className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">RENTED</div>}
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-brand-dark mb-1">{property.title}</h3>
                        <div className="flex items-center gap-1 text-brand-accent text-sm mb-3"><MapPin size={14} /><span>{property.location}</span></div>
                        <div className="flex items-center gap-3 text-xs text-brand-accent mb-4">
                          <span className="flex items-center gap-1"><Bed size={12} /> {property.bedrooms}</span>
                          <span className="flex items-center gap-1"><Bath size={12} /> {property.bathrooms}</span>
                          <span className="flex items-center gap-1"><Eye size={12} /> {property.views}</span>
                        </div>
                        <div className="flex gap-2">
                          {!property.isRented && <button onClick={() => markAsRented(property.id)} className="flex-1 px-3 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors">Mark Rented</button>}
                          <button onClick={() => deleteListing(property.id)} className="px-3 py-2 bg-red-50 text-red-500 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
          {activeTab === 'analytics' && (
            <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card rounded-2xl p-8 text-center">
              <TrendingUp size={28} className="text-brand-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-brand-dark mb-2">Analytics Coming Soon</h3>
              <p className="text-brand-accent">Detailed analytics dashboard with charts and insights will be available in the next update.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {showAddModal && <AddPropertyModal onClose={() => setShowAddModal(false)} />}
      </AnimatePresence>
    </div>
  )
}

function AddPropertyModal({ onClose }) {
  const [formData, setFormData] = useState({ title: '', description: '', price: '', location: '', propertyType: 'apartment', bedrooms: '2', bathrooms: '1', area: '', amenities: [] })
  const [errors, setErrors] = useState({})
  const { createListing, isLoading } = useListingStore()
  const { user } = useAuthStore()
  const amenitiesList = ['AC', 'Parking', 'Security', 'Pool', 'Generator', 'Water', 'Garden', 'CCTV']

  const toggleAmenity = (amenity) => {
    setFormData(prev => ({ ...prev, amenities: prev.amenities.includes(amenity) ? prev.amenities.filter(a => a !== amenity) : [...prev.amenities, amenity] }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.price.trim()) newErrors.price = 'Price is required'
    if (!formData.location.trim()) newErrors.location = 'Location is required'
    if (!formData.area.trim()) newErrors.area = 'Area is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    const result = await createListing({
      ...formData, price: parseInt(formData.price), bedrooms: parseInt(formData.bedrooms), bathrooms: parseInt(formData.bathrooms), area: parseInt(formData.area),
      images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
      landlordId: user?.id, landlordName: user?.name, landlordPhone: user?.phone,
    })
    if (result.success) onClose()
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-brand-dark">Add New Property</h3>
          <button onClick={onClose} className="p-2 hover:bg-brand-light/50 rounded-lg transition-colors"><X size={20} className="text-brand-accent" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1.5">Property Title</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Modern 3-Bedroom Apartment" className={`input-field ${errors.title ? 'border-red-400' : ''}`} />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1.5">Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData(p => ({ ...p, description: e.target.value }))} placeholder="Describe your property..." rows={3} className="input-field resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-dark mb-1.5">Price (₦/year)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={16} />
                <input type="number" value={formData.price} onChange={(e) => setFormData(p => ({ ...p, price: e.target.value }))} placeholder="500000" className={`input-field pl-10 ${errors.price ? 'border-red-400' : ''}`} />
              </div>
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-dark mb-1.5">Area (m²)</label>
              <input type="number" value={formData.area} onChange={(e) => setFormData(p => ({ ...p, area: e.target.value }))} placeholder="120" className={`input-field ${errors.area ? 'border-red-400' : ''}`} />
              {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1.5">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={16} />
              <input type="text" value={formData.location} onChange={(e) => setFormData(p => ({ ...p, location: e.target.value }))} placeholder="e.g. Finima, Bonny Island" className={`input-field pl-10 ${errors.location ? 'border-red-400' : ''}`} />
            </div>
            {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-dark mb-1.5">Type</label>
              <select value={formData.propertyType} onChange={(e) => setFormData(p => ({ ...p, propertyType: e.target.value }))} className="input-field">
                {['apartment', 'flat', 'duplex', 'bungalow', 'terrace', 'self-contained'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-dark mb-1.5">Beds</label>
              <select value={formData.bedrooms} onChange={(e) => setFormData(p => ({ ...p, bedrooms: e.target.value }))} className="input-field">{[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}</select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-dark mb-1.5">Baths</label>
              <select value={formData.bathrooms} onChange={(e) => setFormData(p => ({ ...p, bathrooms: e.target.value }))} className="input-field">{[1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}</select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-2">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {amenitiesList.map(amenity => (
                <button key={amenity} type="button" onClick={() => toggleAmenity(amenity)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${formData.amenities.includes(amenity) ? 'bg-brand-brown text-brand-cream' : 'bg-brand-cream text-brand-accent border border-brand-light'}`}>{amenity}</button>
              ))}
            </div>
          </div>
          <div className="pt-2">
            <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
              {isLoading ? <div className="w-5 h-5 border-2 border-brand-cream/30 border-t-brand-cream rounded-full animate-spin" /> : <><Plus size={18} />Add Property</>}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}
