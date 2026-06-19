import { MapPin, Mail, Phone } from 'lucide-react';

const LINKS = {
  Platform: ['Browse Listings', 'List a Property', 'KYC Verification', 'Digital Leases', 'Rent Payments'],
  Company:  ['About TechForge', 'Careers', 'Press', 'Blog', 'Contact Us'],
  Legal:    ['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Disclaimer'],
};

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8">

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/HomeBri.png" alt="HomeBridge" className="h-10 w-auto" />
            </div>
            <p className="text-[13px] leading-relaxed text-stone-500 max-w-[260px] mb-5">
              Connecting tenants and landlords intelligently on Bonny Island, Rivers State — powered by TechForge Innovations.
            </p>
            <div className="space-y-2">
              {[
                { Icon: MapPin, text: 'Bonny Island, Rivers State, Nigeria' },
                { Icon: Mail,   text: 'hello@HomeBridge.com'},
                { Icon: Phone,  text: '+234 800 HomeBridge.com'},
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-[12px] text-stone-500">
                  <Icon size={12} className="text-amber-500 flex-shrink-0" strokeWidth={2} />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-stone-200 font-bold text-[13px] mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#home"
                      className="text-stone-500 text-[13px] hover:text-amber-400 transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-600 text-[12px]">
            © {new Date().getFullYear()} HomeBridge — A TechForge Innovations Product. All rights reserved.
          </p>
          <p className="text-stone-600 text-[12px]">
            Crafted with ♥ by{' '}
            <span className="text-amber-500 font-semibold">Aesthetic Codez</span>
            {' '}· TechForge Innovations
          </p>
        </div>

      </div>
    </footer>
  );
}
