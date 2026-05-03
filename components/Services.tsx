'use client';
import { useRef, useEffect } from 'react';
import { Camera, Video, Shield, Lock, Wifi, Router, Network, ArrowRight } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const iconMap: Record<string, React.ElementType> = {
  Camera, Video, Shield, Lock, Wifi, Router, Network,
};

function TiltCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = iconMap[service.icon] || Shield;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass rounded-xl p-6 group cursor-pointer relative overflow-hidden"
      style={{
        transition: 'transform 0.15s ease, box-shadow 0.3s ease',
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(0,170,255,0.08) 0%, transparent 70%)' }} />

      {/* Border glow */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(0,170,255,0.3)' }} />

      {/* Icon */}
      <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 relative"
        style={{ background: 'rgba(0,170,255,0.1)' }}>
        <Icon size={22} style={{ color: 'var(--electric)' }} />
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ boxShadow: '0 0 20px rgba(0,170,255,0.4)' }} />
      </div>

      {/* Text */}
      <h3 className="font-display font-600 text-white text-lg mb-2 group-hover:text-electric transition-colors"
        style={{ fontWeight: 600 }}>
        {service.title}
      </h3>
      <p className="font-body text-gray-400 text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      {/* Link */}
      <div className="flex items-center gap-2 text-xs font-body text-gray-500 group-hover:text-electric transition-colors"
        style={{ letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        <span>Learn More</span>
        <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
}

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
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
    <section id="services" ref={sectionRef} className="py-24 relative"
      style={{ background: 'var(--surface)' }}>

      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,170,255,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="section-label mb-4 reveal" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}>
            Our Services
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-4 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.1s', fontWeight: 700 }}>
            Complete Security &<br />
            <span className="gradient-text">Networking Solutions</span>
          </h2>
          <p className="font-body text-gray-400 text-lg reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.2s' }}>
            Professional installation and configuration services for homes and businesses across Dubai.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div key={service.id} className="reveal"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: `all 0.6s ease ${0.1 + i * 0.07}s` }}>
              <TiltCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
