'use client';
import { useRef, useEffect } from 'react';
import { Check, Star, ArrowRight } from 'lucide-react';

interface Package {
  id: string;
  name: string;
  channels: number;
  cameras: number;
  storage: string;
  features: string[];
  price: string;
  popular: boolean;
}

interface PackagesProps {
  packages: Package[];
}

export default function Packages({ packages }: PackagesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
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
    <section id="packages" ref={sectionRef} className="py-24 relative"
      style={{ background: 'var(--graphite)' }}>

      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,80,160,0.06) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-label justify-center mb-4 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}>
            CCTV Packages
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-4 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.1s', fontWeight: 700 }}>
            Choose Your{' '}
            <span className="gradient-text">Protection Plan</span>
          </h2>
          <p className="font-body text-gray-400 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.2s' }}>
            Professional CCTV packages with everything included — equipment, installation, and mobile setup.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <div key={pkg.id}
              className={`reveal relative rounded-2xl p-8 flex flex-col ${
                pkg.popular ? 'glow-blue' : ''
              }`}
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transition: `all 0.6s ease ${0.2 + i * 0.1}s`,
                background: pkg.popular
                  ? 'linear-gradient(135deg, rgba(0,80,160,0.4) 0%, rgba(0,40,100,0.6) 100%)'
                  : 'rgba(255,255,255,0.03)',
                border: pkg.popular
                  ? '1px solid rgba(0,170,255,0.4)'
                  : '1px solid rgba(255,255,255,0.07)',
              }}>

              {/* Popular badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1 rounded-full text-xs font-display font-600"
                  style={{ background: 'linear-gradient(135deg, #0066CC, #00AAFF)', color: 'white', letterSpacing: '0.1em' }}>
                  <Star size={10} fill="white" />
                  MOST POPULAR
                </div>
              )}

              {/* Channel badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5"
                style={{
                  background: 'rgba(0,170,255,0.1)',
                  border: '1px solid rgba(0,170,255,0.2)',
                  width: 'fit-content',
                }}>
                <div className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: 'var(--electric)' }} />
                <span className="text-xs font-body" style={{ color: 'var(--electric)', letterSpacing: '0.1em' }}>
                  {pkg.channels}CH SYSTEM
                </span>
              </div>

              {/* Name */}
              <h3 className="font-display text-2xl font-700 text-white mb-2" style={{ fontWeight: 700 }}>
                {pkg.name}
              </h3>

              {/* Specs quick view */}
              <div className="flex gap-4 mb-6">
                <div className="text-center">
                  <div className="font-display text-xl font-700 gradient-text">{pkg.cameras}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Cameras</div>
                </div>
                <div className="w-px bg-white/10" />
                <div className="text-center">
                  <div className="font-display text-sm font-600 text-white">{pkg.storage}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Storage</div>
                </div>
              </div>

              {/* Features */}
              <div className="flex-1 space-y-3 mb-8">
                {pkg.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(0,170,255,0.15)' }}>
                      <Check size={10} style={{ color: 'var(--electric)' }} />
                    </div>
                    <span className="font-body text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price + CTA */}
              <div className="border-t border-white/10 pt-6">
                <div className="font-body text-xs text-gray-500 mb-1 uppercase tracking-widest">Starting from</div>
                <div className="font-display text-lg font-600 text-white mb-4">{pkg.price}</div>
                <a href="#contact"
                  className={`flex items-center justify-center gap-2 w-full py-3 px-6 rounded-lg font-display text-sm font-600 transition-all ${
                    pkg.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                  style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Get This Package
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA note */}
        <p className="text-center text-gray-500 text-sm mt-10 reveal"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.5s' }}>
          All packages include free site survey, professional installation, and 1-year warranty.
        </p>
      </div>
    </section>
  );
}
