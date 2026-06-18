import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Phone, MoreVertical, ArrowLeft, Trash2, Check, CheckCheck } from 'lucide-react'
import useChatStore from '../../store/chatStore'
import useAuthStore from '../../store/authStore'

export default function ChatInterface() {
  const [message, setMessage] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const { user } = useAuthStore()
  const { activeConversation, messages, isTyping, sendMessage, setActiveConversation, deleteConversation } = useChatStore()
  const conversationMessages = activeConversation ? (messages[activeConversation.id] || []) : []

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [conversationMessages, isTyping])
  useEffect(() => { inputRef.current?.focus() }, [activeConversation])

  const handleSend = async () => {
    if (!message.trim() || !activeConversation) return
    const text = message.trim()
    setMessage('')
    await sendMessage(activeConversation.id, text, user?.id || 'me')
  }

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }

  const handleDelete = () => {
    if (activeConversation) { deleteConversation(activeConversation.id); setShowMenu(false) }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
  }

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-brand-cream/50">
        <div className="text-center px-4">
          <div className="w-16 h-16 rounded-2xl bg-brand-light/50 flex items-center justify-center mx-auto mb-4"><Send size={28} className="text-brand-accent" /></div>
          <h3 className="text-xl font-bold text-brand-dark mb-2">Your Messages</h3>
          <p className="text-brand-accent max-w-sm">Select a conversation from the sidebar to start chatting with landlords or tenants.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-white/60 backdrop-blur-sm h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-brand-light/50 bg-white/80">
        <div className="flex items-center gap-3">
          <button onClick={() => setActiveConversation(null)} className="lg:hidden p-2 hover:bg-brand-light/50 rounded-lg transition-colors"><ArrowLeft size={20} className="text-brand-dark" /></button>
          <div className="w-10 h-10 rounded-full bg-brand-brown/10 flex items-center justify-center">
            <span className="text-brand-brown font-bold text-sm">{activeConversation.participantName?.charAt(0)}</span>
          </div>
          <div>
            <h3 className="font-semibold text-brand-dark text-sm">{activeConversation.participantName}</h3>
            <p className="text-xs text-green-600 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full" />Online</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-brand-light/50 rounded-lg transition-colors text-brand-accent"><Phone size={18} /></button>
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="p-2 hover:bg-brand-light/50 rounded-lg transition-colors text-brand-accent"><MoreVertical size={18} /></button>
            <AnimatePresence>
              {showMenu && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-lg border border-brand-light/50 py-1 z-10">
                  <button onClick={handleDelete} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"><Trash2 size={14} />Delete Chat</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
        <AnimatePresence initial={false}>
          {conversationMessages.map((msg, index) => {
            const isMe = msg.senderId === (user?.id || 'me')
            const showAvatar = index === 0 || conversationMessages[index - 1]?.senderId !== msg.senderId
            return (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-end gap-2 max-w-[75%] ${isMe ? 'flex-row-reverse' : ''}`}>
                  {!isMe && showAvatar && (
                    <div className="w-7 h-7 rounded-full bg-brand-brown/10 flex items-center justify-center shrink-0 mb-1">
                      <span className="text-brand-brown text-xs font-bold">{activeConversation.participantName?.charAt(0)}</span>
                    </div>
                  )}
                  <div className={`px-4 py-2.5 rounded-2xl text-sm ${isMe ? 'bg-brand-brown text-brand-cream rounded-br-md' : 'bg-white border border-brand-light/50 text-brand-dark rounded-bl-md'}`}>
                    <p>{msg.text}</p>
                    <div className={`flex items-center gap-1 mt-1 ${isMe ? 'justify-end' : ''}`}>
                      <span className={`text-[10px] ${isMe ? 'text-brand-cream/70' : 'text-brand-accent'}`}>{formatTime(msg.timestamp)}</span>
                      {isMe && <span className="text-brand-cream/70">{msg.status === 'sent' ? <Check size={10} /> : msg.status === 'delivered' ? <CheckCheck size={10} /> : <CheckCheck size={10} className="text-blue-300" />}</span>}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        <AnimatePresence>
          {isTyping && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-brand-brown/10 flex items-center justify-center">
                <span className="text-brand-brown text-xs font-bold">{activeConversation.participantName?.charAt(0)}</span>
              </div>
              <div className="bg-white border border-brand-light/50 rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex items-center gap-1">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-brand-accent rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-brand-accent rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-brand-accent rounded-full" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-brand-light/50 bg-white/80">
        <div className="flex items-center gap-2">
          <input ref={inputRef} type="text" value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={handleKeyDown}
            placeholder="Type a message..." className="flex-1 px-4 py-3 rounded-xl border border-brand-light bg-brand-cream/50 text-brand-dark placeholder:text-brand-accent/50 focus:outline-none focus:ring-2 focus:ring-brand-brown/30 focus:border-brand-brown transition-all" />
          <motion.button whileTap={{ scale: 0.95 }} onClick={handleSend} disabled={!message.trim()}
            className="w-11 h-11 rounded-xl bg-brand-brown text-brand-cream flex items-center justify-center hover:bg-brand-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"><Send size={18} /></motion.button>
        </div>
      </div>
    </div>
  )
}
