import { motion } from 'framer-motion'
import { ShieldCheck, FileText, Lock, CreditCard, MessageSquare } from 'lucide-react'

const sections = [
  { icon: FileText, title: 'Terms of Service', content: 'By using HomeBridge, you agree to these terms. HomeBridge is a platform connecting landlords and tenants in Bonny Island, Nigeria. We facilitate property listings, communications, and payments but are not a party to any rental agreement between users.' },
  { icon: Lock, title: 'Privacy Policy', content: 'We collect personal information including name, email, phone number, and profile photos to provide our services. Your data is stored securely and never sold to third parties. We use industry-standard encryption for all sensitive data.' },
  { icon: ShieldCheck, title: 'User Conduct', content: 'Users must provide accurate information. Landlords must own or have legal authority to list properties. Tenants must be truthful in inquiries. Harassment, fraud, or misuse of the platform will result in account termination.' },
  { icon: CreditCard, title: 'Payments', content: 'All payments are processed securely through Paystack. HomeBridge does not store card details. Rent payments are between tenant and landlord. Platform fees, where applicable, are clearly disclosed before any transaction.' },
  { icon: MessageSquare, title: 'Communications', content: 'All communications between users should remain on the platform for safety and dispute resolution. Users are prohibited from sharing personal contact information until both parties agree to proceed.' },
]

export default function Terms() {
  return (
    <div className="min-h-screen bg-brand-cream pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-brand-brown/10 flex items-center justify-center mx-auto mb-4"><ShieldCheck size={32} className="text-brand-brown" /></div>
            <h1 className="text-3xl font-bold text-brand-dark mb-2">Terms & Conditions</h1>
            <p className="text-brand-accent">Last updated: June 18, 2026</p>
          </div>
          <div className="space-y-6">
            {sections.map((section, i) => (
              <motion.div key={section.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-brown/10 flex items-center justify-center"><section.icon size={20} className="text-brand-brown" /></div>
                  <h2 className="text-lg font-bold text-brand-dark">{section.title}</h2>
                </div>
                <p className="text-brand-accent leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 p-6 bg-brand-brown/5 rounded-2xl text-center">
            <p className="text-sm text-brand-accent">By continuing to use HomeBridge, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
