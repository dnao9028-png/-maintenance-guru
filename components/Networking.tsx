'use client';
import { useRef, useEffect } from 'react';
import { Wifi, Globe, Radio, Zap, ArrowRight } from 'lucide-react';

const networkFeatures = [
  {
    icon: Wifi,
    title: 'Enterprise WiFi Access Points',
    description: 'Seamless roaming and maximum coverage with enterprise-grade access points. Perfect for villas, offices, and warehouses.',
  },
  {
    icon: Globe,
    title: 'Router Configuration & Hardening',
    description: 'Professional router setup with security hardening, VPN configuration, and QoS optimization.',
  },
  {
    icon: Radio,
    title: 'Bridge & Repeater Systems',
    description: 'Extend your network to hard-to-reach areas using wireless bridge and repeater technology.',
  },
  {
    icon: Zap,
    title: 'Network Optimization',
    description: 'Speed analysis, interference elimination, and channel optimization for maximum performance.',
  },
];

export default function Networking() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0) translateX(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="networking" ref={sectionRef} className="py-24 relative"
      style={{ background: 'var(--graphite)' }}>

      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Decorative circle */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,170,255,0.06) 0%, transparent 70%)',
          transform: 'translate(30%, -50%)',
        }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <div>
            <div className="section-label mb-4 reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease' }}>
              Networking Solutions
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-6 reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease 0.1s', fontWeight: 700 }}>
              Seamless Connectivity<br />
              <span className="gradient-text">Everywhere You Need</span>
            </h2>
            <p className="font-body text-gray-400 text-lg leading-relaxed mb-8 reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease 0.2s' }}>
              Dead zones and slow connections are a thing of the past. Our networking solutions deliver enterprise-level WiFi coverage for any property size.
            </p>

            <div className="space-y-3 mb-8">
              {['Ubiquiti UniFi Systems', 'TP-Link Omada Series', 'Cisco Meraki Solutions', 'Custom Mesh Configurations'].map((item, i) => (
                <div key={item} className="flex items-center gap-3 reveal"
                  style={{ opacity: 0, transform: 'translateX(-20px)', transition: `all 0.6s ease ${0.3 + i * 0.05}s` }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--electric)' }} />
                  <span className="font-body text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary inline-flex reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease 0.5s' }}>
              <ArrowRight size={16} />
              Get Network Assessment
            </a>
          </div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {networkFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title}
                  className="glass rounded-xl p-5 group hover:glow-blue transition-all duration-500 reveal"
                  style={{ opacity: 0, transform: 'translateY(20px)', transition: `all 0.6s ease ${0.2 + i * 0.1}s` }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: 'rgba(0,170,255,0.1)' }}>
                    <Icon size={18} style={{ color: 'var(--electric)' }} />
                  </div>
                  <h3 className="font-display font-600 text-white text-sm mb-2">{feature.title}</h3>
                  <p className="font-body text-xs text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
