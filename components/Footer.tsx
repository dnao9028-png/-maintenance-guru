import { Shield, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  contact: { phone: string; email: string; address: string };
  services: { id: string; title: string }[];
}

export default function Footer({ contact, services }: FooterProps) {
  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-sm flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0066CC, #00AAFF)' }}>
                <Shield size={16} className="text-white" />
              </div>
              <span className="font-display font-700 text-white text-lg">
                Maintenance <span style={{ color: 'var(--electric)' }}>Guru</span>
              </span>
            </div>
            <p className="font-body text-gray-400 text-sm leading-relaxed mb-5">
              Dubai's trusted smart security and networking specialists. Professional installation with premium equipment.
            </p>
            <div className="flex gap-3">
              {['in', 'tw', 'ig'].map(s => (
                <div key={s} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-xs text-gray-400 hover:text-electric cursor-pointer transition-colors uppercase"
                  style={{ fontFamily: 'var(--font-body)' }}>
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-600 text-white mb-5 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s.id}>
                  <a href="#services"
                    className="font-body text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full inline-block" style={{ background: 'var(--electric)' }} />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-600 text-white mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'CCTV Packages', href: '#packages' },
                { label: 'Why Choose Us', href: '#why-us' },
                { label: 'Networking', href: '#networking' },
                { label: 'How It Works', href: '#how-it-works' },
                { label: 'Free Quote', href: '#contact' },
              ].map(link => (
                <li key={link.label}>
                  <a href={link.href}
                    className="font-body text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full inline-block" style={{ background: 'var(--electric)' }} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-600 text-white mb-5 text-sm uppercase tracking-widest">Contact</h4>
            <div className="space-y-3">
              <a href={`tel:${contact.phone}`}
                className="flex items-center gap-3 font-body text-sm text-gray-400 hover:text-white transition-colors">
                <Phone size={14} style={{ color: 'var(--electric)', flexShrink: 0 }} />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`}
                className="flex items-center gap-3 font-body text-sm text-gray-400 hover:text-white transition-colors">
                <Mail size={14} style={{ color: 'var(--electric)', flexShrink: 0 }} />
                {contact.email}
              </a>
              <div className="flex items-start gap-3 font-body text-sm text-gray-400">
                <MapPin size={14} style={{ color: 'var(--electric)', flexShrink: 0, marginTop: 2 }} />
                {contact.address}
              </div>
            </div>

            <div className="mt-6">
              <a href="#contact" className="btn-primary text-xs py-2.5 px-5 inline-flex">
                Get Free Quote
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-gray-500">
            © {new Date().getFullYear()} Maintenance Guru. All rights reserved. Dubai, UAE.
          </p>
          <div className="flex gap-6">
            <span className="font-body text-xs text-gray-500">Licensed & Insured</span>
            <span className="font-body text-xs text-gray-500">·</span>
            <span className="font-body text-xs text-gray-500">Dubai Municipality Approved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
