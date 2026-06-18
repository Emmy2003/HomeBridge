import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Home, MessageSquare, Clock, MapPin, Bed, Bath, ArrowRight } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import useListingStore from '../../store/listingStore'
import useChatStore from '../../store/chatStore'
import { useNavigate } from 'react-router-dom'

export default function TenantDash() {
  const [activeTab, setActiveTab] = useState('saved')
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { listings } = useListingStore()
  const { conversations, startConversation } = useChatStore()

  const savedListings = listings.slice(0, 2)
  const recentViews = listings.slice(2, 4)

  const handleMessage = (listing) => {
    startConversation({ id: listing.landlordId, name: listing.landlordName, avatar: null })
    navigate('/chat')
  }

  const handleViewListing = (listing) => { navigate(`/listing/${listing.id}`) }

  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-dark">My Dashboard</h1>
          <p className="text-brand-accent mt-1">Welcome back, {user?.name?.split(' ')[0] || 'Tenant'}!</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Saved', value: savedListings.length, icon: Heart, color: 'bg-red-500' },
            { label: 'Messages', value: conversations.length, icon: MessageSquare, color: 'bg-blue-500' },
            { label: 'Viewed', value: recentViews.length, icon: Clock, color: 'bg-purple-500' },
            { label: 'Applications', value: 0, icon: Home, color: 'bg-green-500' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-5">
              <div className={`w-10 h-10 rounded-xl ${stat.color} text-white flex items-center justify-center mb-3`}><stat.icon size={20} /></div>
              <p className="text-2xl font-bold text-brand-dark">{stat.value}</p>
              <p className="text-sm text-brand-accent">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex gap-2 mb-6">
          {[{ id: 'saved', label: 'Saved Properties' }, { id: 'recent', label: 'Recently Viewed' }, { id: 'messages', label: 'Messages' }].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-brand-brown text-brand-cream' : 'bg-white/60 text-brand-accent hover:bg-white'}`}>{tab.label}</button>
          ))}
        </div>
        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedListings.length > 0 ? savedListings.map((listing, index) => (
              <motion.div key={listing.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer" onClick={() => handleViewListing(listing)}>
                <div className="relative aspect-[4/3]">
                  <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-brand-brown text-brand-cream text-xs font-bold rounded-lg">₦{(listing.price / 1000000).toFixed(1)}M/yr</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-brand-dark mb-1">{listing.title}</h3>
                  <div className="flex items-center gap-1 text-brand-accent text-sm mb-3"><MapPin size={14} /><span>{listing.location}</span></div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-brand-accent">
                      <span className="flex items-center gap-1"><Bed size={12} /> {listing.bedrooms}</span>
                      <span className="flex items-center gap-1"><Bath size={12} /> {listing.bathrooms}</span>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); handleMessage(listing); }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-brand-brown text-brand-cream text-xs font-medium rounded-lg hover:bg-brand-dark transition-colors"><MessageSquare size={12} />Message</button>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full glass-card rounded-2xl p-12 text-center">
                <Heart size={28} className="text-brand-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-brand-dark mb-2">No saved properties</h3>
                <p className="text-brand-accent mb-4">Browse listings and save your favorites.</p>
                <button onClick={() => navigate('/browse')} className="btn-primary">Browse Listings</button>
              </div>
            )}
          </div>
        )}
        {activeTab === 'recent' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentViews.length > 0 ? recentViews.map((listing, index) => (
              <motion.div key={listing.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer" onClick={() => handleViewListing(listing)}>
                <div className="relative aspect-[4/3]">
                  <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-brand-brown text-brand-cream text-xs font-bold rounded-lg">₦{(listing.price / 1000000).toFixed(1)}M/yr</div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/50 text-white text-xs rounded-lg flex items-center gap-1"><Clock size={10} />Viewed recently</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-brand-dark mb-1">{listing.title}</h3>
                  <div className="flex items-center gap-1 text-brand-accent text-sm"><MapPin size={14} /><span>{listing.location}</span></div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full glass-card rounded-2xl p-12 text-center">
                <Clock size={28} className="text-brand-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-brand-dark mb-2">No recent views</h3>
                <p className="text-brand-accent mb-4">Start browsing to see your history.</p>
                <button onClick={() => navigate('/browse')} className="btn-primary">Browse Listings</button>
              </div>
            )}
          </div>
        )}
        {activeTab === 'messages' && (
          <div className="glass-card rounded-2xl overflow-hidden">
            {conversations.length > 0 ? (
              <div className="divide-y divide-brand-light/30">
                {conversations.map((conv) => (
                  <button key={conv.id} onClick={() => navigate('/chat')} className="w-full flex items-center gap-4 p-4 text-left hover:bg-brand-brown/5 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-brand-brown/10 flex items-center justify-center">
                      <span className="text-brand-brown font-bold">{conv.participantName?.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-brand-dark">{conv.participantName}</h4>
                      <p className="text-sm text-brand-accent truncate">{conv.lastMessage || 'No messages'}</p>
                    </div>
                    <ArrowRight size={16} className="text-brand-accent" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <MessageSquare size={28} className="text-brand-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-brand-dark mb-2">No messages yet</h3>
                <p className="text-brand-accent mb-4">Contact landlords from listing pages.</p>
                <button onClick={() => navigate('/browse')} className="btn-primary">Browse Listings</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
