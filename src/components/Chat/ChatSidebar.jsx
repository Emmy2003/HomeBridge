import { motion } from 'framer-motion'
import { MessageSquare, Search } from 'lucide-react'
import useChatStore from '../../store/chatStore'
import { useState } from 'react'

export default function ChatSidebar() {
  const [searchQuery, setSearchQuery] = useState('')
  const { conversations, activeConversation, setActiveConversation } = useChatStore()
  const filtered = conversations.filter(c => c.participantName.toLowerCase().includes(searchQuery.toLowerCase()))

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now - date
    if (diff < 86400000) return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="w-full lg:w-80 bg-white/70 backdrop-blur-sm border-r border-brand-light/50 flex flex-col h-full">
      <div className="p-4 border-b border-brand-light/50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-brand-dark flex items-center gap-2"><MessageSquare size={22} className="text-brand-brown" />Messages</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-accent" size={16} />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-light bg-brand-cream/50 text-sm text-brand-dark placeholder:text-brand-accent/50 focus:outline-none focus:ring-2 focus:ring-brand-brown/30 focus:border-brand-brown transition-all" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {filtered.length === 0 ? (
          <div className="text-center py-8 px-4">
            <p className="text-brand-accent text-sm">{searchQuery ? 'No conversations found.' : 'No messages yet. Start a conversation from a listing.'}</p>
          </div>
        ) : (
          <div className="divide-y divide-brand-light/30">
            {filtered.map((conversation) => (
              <motion.button key={conversation.id} whileHover={{ backgroundColor: 'rgba(107, 68, 35, 0.05)' }}
                onClick={() => setActiveConversation(conversation)}
                className={`w-full flex items-center gap-3 p-4 text-left transition-colors ${activeConversation?.id === conversation.id ? 'bg-brand-brown/5' : ''}`}>
                <div className="w-11 h-11 rounded-full bg-brand-brown/10 flex items-center justify-center shrink-0">
                  <span className="text-brand-brown font-bold text-sm">{conversation.participantName?.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-brand-dark text-sm truncate">{conversation.participantName}</h4>
                    <span className="text-[10px] text-brand-accent shrink-0">{formatTime(conversation.lastMessageTime)}</span>
                  </div>
                  <p className="text-xs text-brand-accent truncate mt-0.5">{conversation.lastMessage || 'No messages yet'}</p>
                </div>
                {conversation.unread > 0 && <span className="w-5 h-5 bg-brand-brown rounded-full text-[10px] font-bold text-brand-cream flex items-center justify-center shrink-0">{conversation.unread}</span>}
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
