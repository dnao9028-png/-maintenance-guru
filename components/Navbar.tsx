'use client';
import { useState, useEffect } from 'react';
import { Shield, Phone, Menu, X } from 'lucide-react';

interface NavbarProps {
  contact: { phone: string; email: string };
}

export default function Navbar({ contact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Packages', href: '#packages' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Networking', href: '#networking' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(10,10,15,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-sm flex items-center justify-center relative"
            style={{ background: 'linear-gradient(135deg, #0066CC, #00AAFF)' }}>
            <Shield size={16} className="text-white" />
            <div className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ boxShadow: '0 0 20px rgba(0,170,255,0.6)' }} />
          </div>
          <span className="font-display font-700 text-white text-lg tracking-tight">
            Maintenance <span className="text-electric" style={{ color: 'var(--electric)' }}>Guru</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a key={link.href} href={link.href}
              className="text-sm font-body text-gray-400 hover:text-white transition-colors duration-200 tracking-wide">
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href={`tel:${contact.phone}`}
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
            <Phone size={14} style={{ color: 'var(--electric)' }} />
            {contact.phone}
          </a>
          <a href="#contact" className="btn-primary text-xs py-2 px-5">
            Free Quote
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/5">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map(link => (
              <a key={link.href} href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-white py-1 transition-colors">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary text-center mt-2"
              onClick={() => setMenuOpen(false)}>
              Get Free Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
