'use client';
import { useRef, useEffect } from 'react';
import { MessageSquare, FileText, Wrench } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Consultation & Site Visit',
    description: 'Our expert technician visits your site, assesses your needs, and designs the perfect security system.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'System Design & Quote',
    description: 'We prepare a detailed proposal with equipment specs, layout plan, and transparent pricing.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Installation & Setup',
    description: 'Professional installation with full testing, configuration, and mobile app setup. Done in a day.',
  },
];

export default function HowItWorks() {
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
              }, i * 120);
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
    <section ref={sectionRef} className="py-24 relative"
      style={{ background: 'var(--surface)' }}>

      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,170,255,0.3), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,170,255,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="section-label justify-center mb-4 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}>
            How It Works
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-4 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.1s', fontWeight: 700 }}>
            Simple. Fast. <span className="gradient-text">Reliable.</span>
          </h2>
          <p className="font-body text-gray-400 reveal"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.2s' }}>
            From first contact to fully operational system — typically completed in just one day.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0,170,255,0.4), transparent)' }} />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number}
                className="relative text-center reveal"
                style={{ opacity: 0, transform: 'translateY(30px)', transition: `all 0.6s ease ${i * 0.15}s` }}>

                {/* Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 font-display text-6xl font-800 pointer-events-none select-none"
                  style={{ color: 'rgba(0,170,255,0.06)', fontWeight: 800, lineHeight: 1, zIndex: 0 }}>
                  {step.number}
                </div>

                {/* Icon circle */}
                <div className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 glass-blue glow-blue">
                  <Icon size={30} style={{ color: 'var(--electric)' }} />
                </div>

                <h3 className="font-display text-xl font-600 text-white mb-3" style={{ fontWeight: 600 }}>
                  {step.title}
                </h3>
                <p className="font-body text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-14 reveal"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.5s' }}>
          <a href="#contact" className="btn-primary">
            Start Your Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
