'use client';
import { useState, useEffect } from 'react';
import {
  Shield, Users, FileText, Settings, LogOut, Bell,
  CheckCircle, Clock, XCircle, Trash2, Save, Plus, Minus,
  BarChart3, Eye, Phone, Mail,
} from 'lucide-react';
import {
  getSiteContent, saveSiteContent, getLeads, updateLeadStatus, deleteLead,
  SiteContent, Lead, defaultContent,
} from '@/lib/firestore';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';

type Tab = 'dashboard' | 'leads' | 'content' | 'settings';

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (user: User) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      onLogin(cred.user);
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--graphite)' }}>
      <div className="w-full max-w-md px-6">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg, #0066CC, #00AAFF)' }}>
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="font-display text-2xl font-700 text-white" style={{ fontWeight: 700 }}>Admin Dashboard</h1>
          <p className="font-body text-gray-400 text-sm mt-1">Maintenance Guru CMS</p>
        </div>
        <div className="glass rounded-2xl p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">Email</label>
              <input type="email" className="admin-input" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <input type="password" className="admin-input" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && (
              <div className="text-red-400 text-sm font-body p-3 rounded-lg"
                style={{ background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.2)' }}>
                {error}
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ─── STATUS BADGE ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: Lead['status'] }) {
  const map = {
    new: { icon: Bell, color: '#00AAFF', bg: 'rgba(0,170,255,0.1)', label: 'New' },
    contacted: { icon: Clock, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', label: 'Contacted' },
    closed: { icon: CheckCircle, color: '#10B981', bg: 'rgba(16,185,129,0.1)', label: 'Closed' },
  };
  const cfg = map[status || 'new'];
  const Icon = cfg.icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-body"
      style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30` }}>
      <Icon size={10} />
      {cfg.label}
    </span>
  );
}

// ─── LEADS TAB ────────────────────────────────────────────────────────────────
function LeadsTab() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeads().then(data => { setLeads(data); setLoading(false); });
  }, []);

  const handleStatus = async (id: string, status: Lead['status']) => {
    await updateLeadStatus(id, status);
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this lead?')) return;
    await deleteLead(id);
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const counts = {
    new: leads.filter(l => l.status === 'new' || !l.status).length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    closed: leads.filter(l => l.status === 'closed').length,
  };

  if (loading) return <div className="text-gray-400 text-center py-20 font-body">Loading leads...</div>;

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'New Leads', count: counts.new, color: '#00AAFF' },
          { label: 'Contacted', count: counts.contacted, color: '#F59E0B' },
          { label: 'Closed', count: counts.closed, color: '#10B981' },
        ].map(s => (
          <div key={s.label} className="glass rounded-xl p-5 text-center">
            <div className="font-display text-3xl font-700 mb-1" style={{ color: s.color, fontWeight: 700 }}>{s.count}</div>
            <div className="font-body text-xs text-gray-400 uppercase tracking-widest">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-display font-600 text-white">{leads.length} Total Leads</h3>
        </div>
        {leads.length === 0 ? (
          <div className="text-center py-16 text-gray-500 font-body">No leads yet. Share your site!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {['Name', 'Phone', 'Service', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left p-4 font-body text-xs text-gray-500 uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map(lead => (
                  <tr key={lead.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                    className="hover:bg-white/2 transition-colors">
                    <td className="p-4 font-body text-white text-sm">{lead.name}</td>
                    <td className="p-4">
                      <a href={`tel:${lead.phone}`} className="font-body text-sm text-electric hover:underline flex items-center gap-1"
                        style={{ color: 'var(--electric)' }}>
                        <Phone size={12} /> {lead.phone}
                      </a>
                    </td>
                    <td className="p-4 font-body text-sm text-gray-300">{lead.service}</td>
                    <td className="p-4"><StatusBadge status={lead.status} /></td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <select
                          className="text-xs px-2 py-1 rounded font-body"
                          style={{ background: 'var(--surface2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                          value={lead.status || 'new'}
                          onChange={e => handleStatus(lead.id!, e.target.value as Lead['status'])}>
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button onClick={() => handleDelete(lead.id!)}
                          className="p-1.5 rounded text-gray-500 hover:text-red-400 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CONTENT TAB ──────────────────────────────────────────────────────────────
function ContentTab() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState<'hero' | 'contact' | 'stats' | 'services' | 'packages' | 'whyus'>('hero');

  useEffect(() => {
    getSiteContent().then(data => { setContent(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSiteContent(content);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch { alert('Save failed. Check Firebase permissions.'); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="text-gray-400 text-center py-20 font-body">Loading content...</div>;

  const sections = ['hero', 'contact', 'stats', 'services', 'packages', 'whyus'] as const;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-xl font-600 text-white">Site Content Editor</h2>
        <button onClick={handleSave} disabled={saving} className="btn-primary text-sm py-2.5 px-6 flex items-center gap-2">
          {saved ? <CheckCircle size={16} /> : <Save size={16} />}
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="glass rounded-2xl p-4 h-fit">
          {sections.map(s => (
            <button key={s} onClick={() => setActiveSection(s)}
              className="w-full text-left px-4 py-2.5 rounded-lg mb-1 font-body text-sm transition-all capitalize"
              style={{
                background: activeSection === s ? 'rgba(0,170,255,0.1)' : 'transparent',
                color: activeSection === s ? 'var(--electric)' : '#9CA3AF',
              }}>
              {s === 'whyus' ? 'Why Choose Us' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {/* Editor */}
        <div className="lg:col-span-3 glass rounded-2xl p-6 space-y-5">

          {activeSection === 'hero' && (
            <>
              <h3 className="font-display font-600 text-white mb-4">Hero Section</h3>
              {[
                { label: 'Headline', key: 'headline', multiline: true },
                { label: 'Subheadline', key: 'subheadline', multiline: false },
                { label: 'Primary CTA Text', key: 'ctaPrimary', multiline: false },
                { label: 'Secondary CTA Text', key: 'ctaSecondary', multiline: false },
              ].map(field => (
                <div key={field.key}>
                  <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">{field.label}</label>
                  {field.multiline ? (
                    <textarea className="admin-input resize-none" rows={2}
                      value={(content.hero as any)[field.key]}
                      onChange={e => setContent({ ...content, hero: { ...content.hero, [field.key]: e.target.value } })} />
                  ) : (
                    <input type="text" className="admin-input"
                      value={(content.hero as any)[field.key]}
                      onChange={e => setContent({ ...content, hero: { ...content.hero, [field.key]: e.target.value } })} />
                  )}
                </div>
              ))}
            </>
          )}

          {activeSection === 'contact' && (
            <>
              <h3 className="font-display font-600 text-white mb-4">Contact Information</h3>
              {['phone', 'email', 'address'].map(field => (
                <div key={field}>
                  <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2 capitalize">{field}</label>
                  <input type="text" className="admin-input"
                    value={(content.contact as any)[field]}
                    onChange={e => setContent({ ...content, contact: { ...content.contact, [field]: e.target.value } })} />
                </div>
              ))}
            </>
          )}

          {activeSection === 'stats' && (
            <>
              <h3 className="font-display font-600 text-white mb-4">Stats / Counters</h3>
              {[
                { label: 'Projects Completed', key: 'projects' },
                { label: 'Clients Served', key: 'clients' },
                { label: 'Years Experience', key: 'experience' },
                { label: 'Satisfaction (%)', key: 'satisfaction' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block font-body text-xs text-gray-400 uppercase tracking-widest mb-2">{field.label}</label>
                  <input type="number" className="admin-input"
                    value={(content.stats as any)[field.key]}
                    onChange={e => setContent({ ...content, stats: { ...content.stats, [field.key]: Number(e.target.value) } })} />
                </div>
              ))}
            </>
          )}

          {activeSection === 'services' && (
            <>
              <h3 className="font-display font-600 text-white mb-4">Services</h3>
              {content.services.map((service, i) => (
                <div key={service.id} className="p-4 rounded-xl mb-3" style={{ background: 'var(--surface2)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-body text-sm text-gray-300">Service #{i + 1}</span>
                    <button onClick={() => setContent({ ...content, services: content.services.filter((_, j) => j !== i) })}
                      className="text-red-400 hover:text-red-300 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  {['title', 'description', 'icon'].map(field => (
                    <div key={field} className="mb-2">
                      <label className="block font-body text-xs text-gray-500 uppercase tracking-widest mb-1 capitalize">{field}</label>
                      <input type="text" className="admin-input"
                        value={(service as any)[field]}
                        onChange={e => {
                          const updated = [...content.services];
                          (updated[i] as any)[field] = e.target.value;
                          setContent({ ...content, services: updated });
                        }} />
                    </div>
                  ))}
                </div>
              ))}
              <button onClick={() => setContent({
                ...content,
                services: [...content.services, { id: Date.now().toString(), title: 'New Service', description: '', icon: 'Shield' }]
              })} className="btn-secondary text-sm flex items-center gap-2">
                <Plus size={14} /> Add Service
              </button>
            </>
          )}

          {activeSection === 'packages' && (
            <>
              <h3 className="font-display font-600 text-white mb-4">CCTV Packages</h3>
              {content.packages.map((pkg, i) => (
                <div key={pkg.id} className="p-4 rounded-xl mb-3" style={{ background: 'var(--surface2)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-body text-sm text-gray-300">{pkg.name}</span>
                    <label className="flex items-center gap-2 text-xs text-gray-400 font-body cursor-pointer">
                      <input type="checkbox" checked={pkg.popular}
                        onChange={e => {
                          const updated = [...content.packages];
                          updated[i].popular = e.target.checked;
                          setContent({ ...content, packages: updated });
                        }} />
                      Popular
                    </label>
                  </div>
                  {['name', 'price', 'storage'].map(field => (
                    <div key={field} className="mb-2">
                      <label className="block font-body text-xs text-gray-500 uppercase tracking-widest mb-1 capitalize">{field}</label>
                      <input type="text" className="admin-input"
                        value={(pkg as any)[field]}
                        onChange={e => {
                          const updated = [...content.packages];
                          (updated[i] as any)[field] = e.target.value;
                          setContent({ ...content, packages: updated });
                        }} />
                    </div>
                  ))}
                  <div>
                    <label className="block font-body text-xs text-gray-500 uppercase tracking-widest mb-2">Features</label>
                    {pkg.features.map((feat, j) => (
                      <div key={j} className="flex gap-2 mb-1">
                        <input type="text" className="admin-input"
                          value={feat}
                          onChange={e => {
                            const updated = [...content.packages];
                            updated[i].features[j] = e.target.value;
                            setContent({ ...content, packages: updated });
                          }} />
                        <button onClick={() => {
                          const updated = [...content.packages];
                          updated[i].features = updated[i].features.filter((_, k) => k !== j);
                          setContent({ ...content, packages: updated });
                        }} className="text-red-400 px-2"><Minus size={12} /></button>
                      </div>
                    ))}
                    <button onClick={() => {
                      const updated = [...content.packages];
                      updated[i].features.push('New feature');
                      setContent({ ...content, packages: updated });
                    }} className="text-xs text-electric hover:underline mt-1 font-body"
                      style={{ color: 'var(--electric)' }}>+ Add feature</button>
                  </div>
                </div>
              ))}
            </>
          )}

          {activeSection === 'whyus' && (
            <>
              <h3 className="font-display font-600 text-white mb-4">Why Choose Us</h3>
              {content.whyUs.map((item, i) => (
                <div key={item.id} className="p-4 rounded-xl mb-3" style={{ background: 'var(--surface2)' }}>
                  {['title', 'description'].map(field => (
                    <div key={field} className="mb-2">
                      <label className="block font-body text-xs text-gray-500 uppercase tracking-widest mb-1 capitalize">{field}</label>
                      <input type="text" className="admin-input"
                        value={(item as any)[field]}
                        onChange={e => {
                          const updated = [...content.whyUs];
                          (updated[i] as any)[field] = e.target.value;
                          setContent({ ...content, whyUs: updated });
                        }} />
                    </div>
                  ))}
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ADMIN ───────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('dashboard');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u);
      setAuthLoading(false);
    });
    return unsub;
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--graphite)' }}>
        <div className="w-8 h-8 rounded-full border-2 border-electric border-t-transparent animate-spin"
          style={{ borderColor: 'rgba(0,170,255,0.3)', borderTopColor: 'var(--electric)' }} />
      </div>
    );
  }

  if (!user) return <LoginScreen onLogin={setUser} />;

  const navItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'leads', icon: Users, label: 'Leads' },
    { id: 'content', icon: FileText, label: 'Content' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ] as const;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--graphite)' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col"
        style={{ background: 'var(--surface)', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0066CC, #00AAFF)' }}>
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <div className="font-display font-700 text-white text-sm">Maintenance Guru</div>
              <div className="font-body text-xs text-gray-500">Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => setTab(item.id)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 font-body text-sm transition-all"
                style={{
                  background: tab === item.id ? 'rgba(0,170,255,0.1)' : 'transparent',
                  color: tab === item.id ? 'var(--electric)' : '#6B7280',
                  border: tab === item.id ? '1px solid rgba(0,170,255,0.2)' : '1px solid transparent',
                }}>
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,170,255,0.2)' }}>
              <span className="font-display text-sm" style={{ color: 'var(--electric)' }}>
                {user.email?.[0].toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-body text-xs text-white truncate">{user.email}</div>
              <div className="font-body text-xs text-gray-500">Administrator</div>
            </div>
          </div>
          <button onClick={() => signOut(auth)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg font-body text-xs text-gray-400 hover:text-white transition-colors"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-display text-2xl font-700 text-white capitalize" style={{ fontWeight: 700 }}>
              {tab === 'dashboard' ? 'Overview' : tab}
            </h1>
            <p className="font-body text-gray-400 text-sm mt-1">
              {tab === 'dashboard' && 'Welcome back. Here\'s your site performance at a glance.'}
              {tab === 'leads' && 'Manage and track all incoming leads from your website.'}
              {tab === 'content' && 'Edit all website content without redeploying.'}
              {tab === 'settings' && 'Configure site settings and integrations.'}
            </p>
          </div>

          {tab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'Site Status', value: 'Live', icon: Eye, color: '#10B981' },
                  { label: 'Firebase', value: 'Connected', icon: CheckCircle, color: '#10B981' },
                  { label: 'Support', value: '24/7 Active', icon: Clock, color: '#00AAFF' },
                ].map(s => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="glass rounded-xl p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-body text-sm text-gray-400">{s.label}</span>
                        <Icon size={18} style={{ color: s.color }} />
                      </div>
                      <div className="font-display text-xl font-600 text-white" style={{ color: s.color }}>{s.value}</div>
                    </div>
                  );
                })}
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="font-display font-600 text-white mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => setTab('leads')} className="btn-primary text-sm py-2.5 px-5">View Leads</button>
                  <button onClick={() => setTab('content')} className="btn-secondary text-sm py-2.5 px-5">Edit Content</button>
                  <a href="/" target="_blank" className="btn-secondary text-sm py-2.5 px-5">View Website</a>
                </div>
              </div>
            </div>
          )}

          {tab === 'leads' && <LeadsTab />}
          {tab === 'content' && <ContentTab />}
          {tab === 'settings' && (
            <div className="glass rounded-2xl p-8 text-center">
              <Settings size={40} className="mx-auto text-gray-500 mb-4" />
              <h3 className="font-display font-600 text-white mb-2">Settings</h3>
              <p className="font-body text-gray-400 text-sm">
                Additional settings can be configured in your Firebase Console and Vercel Dashboard.
              </p>
              <div className="mt-6 flex gap-3 justify-center">
                <a href="https://console.firebase.google.com" target="_blank" className="btn-secondary text-sm py-2 px-4">Firebase Console</a>
                <a href="https://vercel.com/dashboard" target="_blank" className="btn-secondary text-sm py-2 px-4">Vercel Dashboard</a>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
