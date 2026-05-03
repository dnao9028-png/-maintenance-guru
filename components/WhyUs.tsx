'use client';
import { useRef, useEffect, useState } from 'react';
import { Users, Briefcase, Clock, Star, CheckCircle } from 'lucide-react';

interface WhyUsProps {
  whyUs: { id: string; title: string; description: string }[];
  stats: { projects: number; clients: number; experience: number; satisfaction: number };
}

function AnimatedCounter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, started]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const whyIcons = [Users, Clock, Star, CheckCircle, Briefcase];

export default function WhyUs({ whyUs, stats }: WhyUsProps) {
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
              }, i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const statItems = [
    { icon: Briefcase, value: stats.projects, suffix: '+', label: 'Projects Completed' },
    { icon: Users, value: stats.clients, suffix: '+', label: 'Clients Served' },
    { icon: Clock, value: stats.experience, suffix: '+', label: 'Years Experience' },
    { icon: Star, value: stats.satisfaction, suffix: '%', label: 'Satisfaction Rate' },
  ];

  return (
    <section id="why-us" ref={sectionRef} className="py-24 relative"
      style={{ background: 'var(--surface)' }}>

      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,170,255,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {statItems.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label}
                className="glass rounded-2xl p-6 text-center reveal group hover:glow-blue transition-all duration-500"
                style={{ opacity: 0, transform: 'translateY(20px)', transition: `all 0.6s ease ${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(0,170,255,0.1)' }}>
                  <Icon size={20} style={{ color: 'var(--electric)' }} />
                </div>
                <div className="font-display text-4xl font-800 gradient-text mb-1"
                  style={{ fontWeight: 800 }}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-body text-xs text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Why choose us */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="section-label mb-4 reveal"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}>
              Why Choose Us
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-6 reveal"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.1s', fontWeight: 700 }}>
              Dubai's Most Trusted<br />
              <span className="gradient-text">Security Specialists</span>
            </h2>
            <p className="font-body text-gray-400 text-lg leading-relaxed reveal"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.2s' }}>
              We combine cutting-edge technology with expert installation to deliver security systems that perform flawlessly — day and night.
            </p>
          </div>

          <div className="space-y-4">
            {whyUs.map((item, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <div key={item.id}
                  className="glass rounded-xl p-5 flex gap-4 group hover:border-electric transition-all reveal"
                  style={{
                    opacity: 0,
                    transform: 'translateY(20px)',
                    transition: `all 0.6s ease ${i * 0.1}s`,
                    borderColor: 'transparent',
                  }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(0,170,255,0.1)' }}>
                    <Icon size={18} style={{ color: 'var(--electric)' }} />
                  </div>
                  <div>
                    <h3 className="font-display font-600 text-white mb-1">{item.title}</h3>
                    <p className="font-body text-sm text-gray-400">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
