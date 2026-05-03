import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
  setDoc,
  getDocs,
  query,
  orderBy,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase';

// ─── LEADS ───────────────────────────────────────────────────────────────────

export interface Lead {
  id?: string;
  name: string;
  phone: string;
  service: string;
  message?: string;
  timestamp?: any;
  status?: 'new' | 'contacted' | 'closed';
}

export async function submitLead(lead: Omit<Lead, 'id' | 'timestamp' | 'status'>) {
  const leadsRef = collection(db, 'leads');
  const docRef = await addDoc(leadsRef, {
    ...lead,
    status: 'new',
    timestamp: serverTimestamp(),
  });
  return docRef.id;
}

export async function getLeads(): Promise<Lead[]> {
  const q = query(collection(db, 'leads'), orderBy('timestamp', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Lead));
}

export async function updateLeadStatus(id: string, status: Lead['status']) {
  await setDoc(doc(db, 'leads', id), { status }, { merge: true });
}

export async function deleteLead(id: string) {
  await deleteDoc(doc(db, 'leads', id));
}

// ─── CMS CONTENT ─────────────────────────────────────────────────────────────

export interface SiteContent {
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  stats: {
    projects: number;
    clients: number;
    experience: number;
    satisfaction: number;
  };
  services: {
    id: string;
    title: string;
    description: string;
    icon: string;
  }[];
  packages: {
    id: string;
    name: string;
    channels: number;
    cameras: number;
    storage: string;
    features: string[];
    price: string;
    popular: boolean;
  }[];
  whyUs: {
    id: string;
    title: string;
    description: string;
  }[];
}

export const defaultContent: SiteContent = {
  hero: {
    headline: 'Smart Security.\nComplete Protection.',
    subheadline: 'CCTV • Intercom • Access Control • Smart Networking Solutions',
    ctaPrimary: 'Get Free Quote',
    ctaSecondary: 'Book Installation',
  },
  contact: {
    phone: '0547025910',
    email: 'tomc22998@gmail.com',
    address: 'Dubai, UAE',
  },
  stats: {
    projects: 500,
    clients: 350,
    experience: 8,
    satisfaction: 99,
  },
  services: [
    { id: '1', title: 'CCTV Installation', description: '4, 8 & 16 channel HD surveillance systems with night vision and remote mobile viewing.', icon: 'Camera' },
    { id: '2', title: 'Video Intercom Systems', description: 'Smart video doorbell and intercom systems for residential and commercial properties.', icon: 'Video' },
    { id: '3', title: 'Access Control', description: 'Biometric and card-based access control systems to secure your premises.', icon: 'Shield' },
    { id: '4', title: 'Smart Door Locks', description: 'Keyless entry smart locks with remote access and audit trail capabilities.', icon: 'Lock' },
    { id: '5', title: 'WiFi Access Points', description: 'Enterprise-grade WiFi coverage with seamless roaming across your property.', icon: 'Wifi' },
    { id: '6', title: 'Router Configuration', description: 'Professional router setup, security hardening, and network optimization.', icon: 'Router' },
    { id: '7', title: 'Network Extension', description: 'Bridge, repeater, and extender solutions for complete coverage.', icon: 'Network' },
  ],
  packages: [
    {
      id: '1',
      name: '4 Channel Package',
      channels: 4,
      cameras: 4,
      storage: '1TB HDD',
      features: ['4 HD Cameras', '4CH DVR/NVR', '1TB Storage', 'Mobile Viewing', 'Night Vision', 'Professional Install'],
      price: 'Contact for Price',
      popular: false,
    },
    {
      id: '2',
      name: '8 Channel Package',
      channels: 8,
      cameras: 8,
      storage: '2TB HDD',
      features: ['8 HD Cameras', '8CH DVR/NVR', '2TB Storage', 'Mobile Viewing', 'Night Vision', 'Motion Alerts', 'Professional Install'],
      price: 'Contact for Price',
      popular: true,
    },
    {
      id: '3',
      name: '16 Channel Package',
      channels: 16,
      cameras: 16,
      storage: '4TB HDD',
      features: ['16 HD Cameras', '16CH NVR', '4TB Storage', 'Mobile Viewing', 'Night Vision', 'Motion Alerts', 'Remote Access', 'Professional Install'],
      price: 'Contact for Price',
      popular: false,
    },
  ],
  whyUs: [
    { id: '1', title: 'Expert Technicians', description: 'Certified security professionals with years of Dubai field experience.' },
    { id: '2', title: 'Fast Installation', description: 'Same-day or next-day installation service across Dubai.' },
    { id: '3', title: 'Premium Equipment', description: 'Only top-tier brands — Hikvision, Dahua, and more.' },
    { id: '4', title: 'Affordable Pricing', description: 'Competitive rates with no hidden fees. Transparent quoting.' },
    { id: '5', title: '24/7 Support', description: 'Round-the-clock technical support for all installed systems.' },
  ],
};

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const docRef = doc(db, 'cms', 'siteContent');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data() as SiteContent;
    }
    return defaultContent;
  } catch {
    return defaultContent;
  }
}

export async function saveSiteContent(content: SiteContent) {
  const docRef = doc(db, 'cms', 'siteContent');
  await setDoc(docRef, content);
}
