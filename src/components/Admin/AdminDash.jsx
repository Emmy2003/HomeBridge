import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Home, MessageSquare, TrendingUp, CheckCircle, XCircle, Eye, Trash2, Search } from 'lucide-react'
import useListingStore from '../../store/listingStore'

export default function AdminDash() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const { listings, deleteListing } = useListingStore()

  const stats = [
    { label: 'Total Users', value: 156, icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Total Listings', value: listings.length, icon: Home, color: 'bg-green-500', change: '+8%' },
    { label: 'Messages', value: 342, icon: MessageSquare, color: 'bg-purple-500', change: '+23%' },
    { label: 'Revenue', value: '₦2.4M', icon: TrendingUp, color: 'bg-brand-brown', change: '+15%' },
  ]

  const filteredListings = listings.filter(l => l.title.toLowerCase().includes(searchQuery.toLowerCase()) || l.location.toLowerCase().includes(searchQuery.toLowerCase()))
  const tabs = [{ id: 'overview', label: 'Overview' }, { id: 'listings', label: 'All Listings' }, { id: 'users', label: 'Users' }, { id: 'kyc', label: 'KYC Verifications' }]

  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-brand-brown flex items-center justify-center"><Shield size={20} className="text-brand-cream" /></div>
              <h1 className="text-3xl font-bold text-brand-dark">Super Admin</h1>
            </div>
            <p className="text-brand-accent">Platform overview and management.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${stat.color} text-white flex items-center justify-center`}><stat.icon size={20} /></div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold text-brand-dark">{stat.value}</p>
              <p className="text-sm text-brand-accent">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-brand-brown text-brand-cream' : 'bg-white/60 text-brand-accent hover:bg-white'}`}>{tab.label}</button>
          ))}
        </div>
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-brand-dark mb-4">Recent Listings</h3>
              <div className="space-y-3">
                {listings.slice(0, 5).map(listing => (
                  <div key={listing.id} className="flex items-center gap-3 p-3 bg-white/50 rounded-xl">
                    <img src={listing.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-brand-dark text-sm truncate">{listing.title}</p>
                      <p className="text-xs text-brand-accent">{listing.location}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-lg ${listing.isRented ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>{listing.isRented ? 'Rented' : 'Available'}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-brand-dark mb-4">Platform Activity</h3>
              <div className="space-y-4">
                {[{ action: 'New listing added', detail: 'Modern 3-Bedroom Apartment', time: '2 min ago' }, { action: 'User registered', detail: 'John Doe (Tenant)', time: '15 min ago' }, { action: 'Property rented', detail: 'Cozy 2-Bedroom Flat', time: '1 hr ago' }, { action: 'KYC submitted', detail: 'Sarah Williams', time: '2 hrs ago' }, { action: 'Message sent', detail: 'New inquiry on Duplex', time: '3 hrs ago' }].map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-brown mt-2 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-brand-dark">{activity.action}</p>
                      <p className="text-xs text-brand-accent">{activity.detail}</p>
                      <p className="text-xs text-brand-light mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'listings' && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-brand-light/30">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-accent" size={16} />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search listings..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-brand-light bg-white/80 text-sm text-brand-dark placeholder:text-brand-accent/50 focus:outline-none focus:ring-2 focus:ring-brand-brown/30" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-light/30">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-brand-accent uppercase">Property</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-brand-accent uppercase">Landlord</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-brand-accent uppercase">Price</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-brand-accent uppercase">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-brand-accent uppercase">Views</th>
                    <th className="text-right px-4 py-3 text-xs font-semibold text-brand-accent uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredListings.map((listing) => (
                    <tr key={listing.id} className="border-b border-brand-light/20 hover:bg-brand-brown/5 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={listing.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-medium text-brand-dark text-sm">{listing.title}</p>
                            <p className="text-xs text-brand-accent">{listing.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-brand-dark">{listing.landlordName}</td>
                      <td className="px-4 py-3 text-sm font-medium text-brand-dark">₦{(listing.price / 1000000).toFixed(1)}M</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-lg ${listing.isRented ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
                          {listing.isRented ? <XCircle size={12} /> : <CheckCircle size={12} />}{listing.isRented ? 'Rented' : 'Available'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-brand-accent">{listing.views}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button className="p-1.5 hover:bg-brand-light/50 rounded-lg transition-colors text-brand-accent"><Eye size={14} /></button>
                          <button onClick={() => deleteListing(listing.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-red-500"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'users' && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Users size={32} className="text-brand-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold text-brand-dark mb-2">User Management</h3>
            <p className="text-brand-accent">Full user table with KYC status, roles, and actions coming in the next update.</p>
          </div>
        )}
        {activeTab === 'kyc' && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Shield size={32} className="text-brand-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold text-brand-dark mb-2">KYC Verifications</h3>
            <p className="text-brand-accent">Review and approve landlord KYC submissions coming in the next update.</p>
          </div>
        )}
      </div>
    </div>
  )
}
