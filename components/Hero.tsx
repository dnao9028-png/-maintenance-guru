'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ArrowRight, Phone } from 'lucide-react';

interface HeroProps {
  content: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  contact: { phone: string };
}

export default function Hero({ content, contact }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; pulse: number }[] = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    let animId: number;
    let t = 0;

    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.01;

      // Draw grid
      ctx.strokeStyle = 'rgba(0,170,255,0.04)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(0,170,255,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.03;
        const opacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.fillStyle = `rgba(0,170,255,${opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 10,
    });
  };

  const lines = content.headline.split('\n');

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--graphite)' }}
      onMouseMove={handleMouseMove}
    >
      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Radial glow center */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,100,200,0.12) 0%, transparent 70%)',
        }} />

      {/* Top gradient overlay */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, var(--graphite), transparent)' }} />

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--graphite), transparent)' }} />

      {/* Floating orbs */}
      <div className="absolute animate-float pointer-events-none"
        style={{
          width: 300, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,170,255,0.06) 0%, transparent 70%)',
          top: '20%', left: '10%',
          animationDuration: '8s',
        }} />
      <div className="absolute animate-float pointer-events-none"
        style={{
          width: 200, height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)',
          top: '40%', right: '15%',
          animationDuration: '6s',
          animationDelay: '2s',
        }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div
          style={{
            transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
            transition: 'transform 0.1s ease',
          }}
        >
          {/* Label */}
          <div className="section-label mb-8 animate-fade-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
            Dubai's Premium Security Partner
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-800 leading-none mb-6"
            style={{ animationDelay: '0.2s' }}>
            {lines.map((line, i) => (
              <div key={i} className="animate-fade-up" style={{ animationDelay: `${0.2 + i * 0.1}s`, opacity: 0 }}>
                {i === 0 ? (
                  <span className="text-white">{line}</span>
                ) : (
                  <span className="gradient-text text-glow">{line}</span>
                )}
              </div>
            ))}
          </h1>

          {/* Subheadline */}
          <p className="font-body text-gray-400 text-lg md:text-xl max-w-2xl mb-10 animate-fade-up tracking-wide"
            style={{ animationDelay: '0.4s', opacity: 0 }}>
            {content.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up"
            style={{ animationDelay: '0.5s', opacity: 0 }}>
            <a href="#contact" className="btn-primary">
              <ArrowRight size={16} />
              {content.ctaPrimary}
            </a>
            <a href={`tel:${contact.phone}`} className="btn-secondary">
              <Phone size={16} />
              {content.ctaSecondary}
            </a>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-8 animate-fade-up"
            style={{ animationDelay: '0.6s', opacity: 0 }}>
            {[
              { value: '500+', label: 'Projects Done' },
              { value: '8+', label: 'Years Experience' },
              { value: '99%', label: 'Satisfaction Rate' },
              { value: '24/7', label: 'Support' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-2xl font-700 gradient-text">{stat.value}</span>
                <span className="font-body text-xs text-gray-500 tracking-widest uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#services"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 hover:text-electric transition-colors animate-bounce"
        style={{ color: 'rgba(255,255,255,0.3)' }}>
        <ChevronDown size={24} />
      </a>
    </section>
  );
}
