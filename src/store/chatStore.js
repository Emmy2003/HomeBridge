import { create } from 'zustand'

const useChatStore = create((set, get) => ({
  conversations: [],
  activeConversation: null,
  messages: {},
  isLoading: false,
  isTyping: false,
  unreadCount: 0,

  startConversation: (participant) => {
    const existing = get().conversations.find(c => c.participantId === participant.id)
    if (existing) {
      set({ activeConversation: existing })
      return existing
    }
    const newConv = {
      id: 'conv_' + Math.random().toString(36).substr(2, 9),
      participantId: participant.id,
      participantName: participant.name,
      participantAvatar: participant.avatar,
      lastMessage: null,
      lastMessageTime: new Date().toISOString(),
      unread: 0,
    }
    set((state) => ({
      conversations: [newConv, ...state.conversations],
      activeConversation: newConv,
      messages: { ...state.messages, [newConv.id]: [] },
    }))
    return newConv
  },

  setActiveConversation: (conversation) => {
    set((state) => ({
      activeConversation: conversation,
      conversations: state.conversations.map(c => c.id === conversation.id ? { ...c, unread: 0 } : c),
      unreadCount: state.unreadCount - (conversation.unread || 0),
    }))
  },

  sendMessage: async (conversationId, text, senderId) => {
    const message = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      conversationId, senderId, text,
      timestamp: new Date().toISOString(), status: 'sent',
    }
    set((state) => ({
      messages: { ...state.messages, [conversationId]: [...(state.messages[conversationId] || []), message] },
      conversations: state.conversations.map(c => c.id === conversationId ? { ...c, lastMessage: text, lastMessageTime: message.timestamp } : c),
    }))

    if (senderId !== 'bot') {
      set({ isTyping: true })
      await new Promise(r => setTimeout(r, 1500 + Math.random() * 2000))
      const replies = [
        "Thanks for reaching out! I'll get back to you shortly.",
        "That sounds great. When would you like to schedule a viewing?",
        "The property is still available. Would you like to see it?",
        "I appreciate your interest. The rent is negotiable.",
        "Sure, I can arrange that for you.",
      ]
      const reply = {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        conversationId, senderId: 'other',
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date().toISOString(), status: 'delivered',
      }
      set((state) => ({
        isTyping: false,
        messages: { ...state.messages, [conversationId]: [...state.messages[conversationId], reply] },
        conversations: state.conversations.map(c => c.id === conversationId ? { ...c, lastMessage: reply.text, lastMessageTime: reply.timestamp } : c),
      }))
    }
  },

  markAsRead: (conversationId) => {
    set((state) => ({
      conversations: state.conversations.map(c => c.id === conversationId ? { ...c, unread: 0 } : c),
    }))
  },

  deleteConversation: (conversationId) => {
    set((state) => ({
      conversations: state.conversations.filter(c => c.id !== conversationId),
      activeConversation: state.activeConversation?.id === conversationId ? null : state.activeConversation,
      messages: Object.fromEntries(Object.entries(state.messages).filter(([k]) => k !== conversationId)),
    }))
  },
}))

export default useChatStore
