'use client';
import { useState, useRef, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { submitLead } from '@/lib/firestore';

interface ContactFormProps {
  contact: { phone: string; email: string; address: string };
  services: { id: string; title: string }[];
}

export default function ContactForm({ contact, services }: ContactFormProps) {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) {
      setErrorMsg('Please fill in all required fields.');
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      await submitLead({
        name: form.name,
        phone: form.phone,
        service: form.service,
        message: form.message,
      });
      setStatus('success');
      setForm({ name: '', phone: '', service: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please call us directly.');
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative"
      style={{ background: 'var(--graphite)' }}>

      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,80,160,0.08) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left */}
          <div>
            <div className="section-label mb-4 reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease' }}>
              Get In Touch
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-700 text-white mb-6 reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease 0.1s', fontWeight: 700 }}>
              Book Your Free<br />
              <span className="gradient-text">Site Inspection</span>
            </h2>
            <p className="font-body text-gray-400 text-lg leading-relaxed mb-10 reveal"
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: 'all 0.6s ease 0.2s' }}>
              Tell us about your property and requirements. Our expert will visit, assess, and provide a detailed quote — completely free, no obligation.
            </p>

            {/* Contact info */}
            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Call Us Directly', value: contact.phone, href: `tel:${contact.phone}` },
                { icon: Mail, label: 'Email Us', value: contact.email, href: `mailto:${contact.email}` },
                { icon: MapPin, label: 'We Cover', value: contact.address, href: null },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.label}
                    className="flex items-center gap-4 glass rounded-xl p-4 reveal group hover:glow-blue transition-all duration-300"
                    style={{ opacity: 0, transform: 'translateX(-20px)', transition: `all 0.6s ease ${0.3 + i * 0.1}s` }}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(0,170,255,0.1)' }}>
                      <Icon size={18} style={{ color: 'var(--electric)' }} />
                    </div>
                    <div>
                      <div className="font-body text-xs text-gray-500 uppercase tracking-widest mb-0.5">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="font-body text-white hover:text-electric transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <div className="font-body text-white">{item.value}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal"
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.6s ease 0.3s' }}>
            <div className="glass rounded-2xl p-8">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: 'rgba(0,170,255,0.1)' }}>
                    <CheckCircle size={40} style={{ color: 'var(--electric)' }} />
                  </div>
                  <h3 className="font-display text-2xl font-700 text-white mb-3" style={{ fontWeight: 700 }}>
                    Request Received!
                  </h3>
                  <p className="font-body text-gray-400 mb-6">
                    We'll contact you within 1 hour to schedule your free site inspection.
                  </p>
                  <button onClick={() => setStatus('idle')} className="btn-secondary text-sm">
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="admin-input"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      className="admin-input"
                      placeholder="05X XXX XXXX"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">
                      Service Required *
                    </label>
                    <select
                      className="admin-input"
                      value={form.service}
                      onChange={e => setForm({ ...form, service: e.target.value })}
                    >
                      <option value="">Select a service...</option>
                      {services.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Multiple Services">Multiple Services</option>
                      <option value="Not Sure - Need Consultation">Not Sure - Need Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">
                      Additional Details
                    </label>
                    <textarea
                      className="admin-input resize-none"
                      rows={3}
                      placeholder="Tell us about your property, current setup, or any specific requirements..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm font-body p-3 rounded-lg"
                      style={{ background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.2)' }}>
                      <AlertCircle size={16} />
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center"
                    style={{ opacity: status === 'loading' ? 0.7 : 1 }}
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Get Free Site Inspection
                      </>
                    )}
                  </button>

                  <p className="font-body text-xs text-gray-500 text-center">
                    No spam, no obligation. We'll call within 1 hour.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
